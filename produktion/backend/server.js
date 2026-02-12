require("dotenv").config();
const express = require("express");
const sql = require("mssql");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());

// Configuration SQL Server
const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  port: 1433,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
};

// Clé secrète pour JWT
const JWT_SECRET = process.env.JWT_SECRET || "produktion-secret-key-2026";

// --- MIDDLEWARE D'AUTHENTIFICATION ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Nicht authentifiziert' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Token ungültig oder abgelaufen' });
    }
    req.user = user;
    next();
  });
};

// --- CRÉER TABLE UTILISATEURS SI ELLE N'EXISTE PAS ---
const createUsersTable = async () => {
  try {
    await sql.connect(config);
    await sql.query(`
      IF NOT EXISTS (SELECT * FROM sysobjects WHERE name='Users' AND xtype='U')
      CREATE TABLE Users (
        UserID INT IDENTITY(1,1) PRIMARY KEY,
        Username NVARCHAR(50) UNIQUE NOT NULL,
        Password NVARCHAR(255) NOT NULL,
        Email NVARCHAR(100),
        Role NVARCHAR(20) DEFAULT 'user',
        CreatedAt DATETIME DEFAULT GETDATE(),
        LastLogin DATETIME
      )
    `);
    console.log("✅ Table Users vérifiée/créée");
    
    // Créer admin par défaut s'il n'existe pas
    const adminExists = await sql.query`SELECT * FROM Users WHERE Username = 'admin'`;
    if (adminExists.recordset.length === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await sql.query`
        INSERT INTO Users (Username, Password, Role, CreatedAt)
        VALUES ('admin', ${hashedPassword}, 'admin', GETDATE())
      `;
      console.log("✅ Admin par défaut créé");
    }
  } catch (err) {
    console.error("❌ Erreur création table Users:", err);
  }
};

// Exécuter à démarrage
createUsersTable();

// --- ROUTE D'INSCRIPTION (REGISTER) ---
app.post("/api/auth/register", async (req, res) => {
  try {
    console.log("📝 Tentative d'inscription:", req.body.username);
    const { username, password, email } = req.body;

    // Vérifier si les champs sont remplis
    if (!username || !password) {
      return res.status(400).json({ message: "Benutzername und Passwort erforderlich" });
    }

    // Vérifier longueur du mot de passe
    if (password.length < 6) {
      return res.status(400).json({ message: "Passwort muss mindestens 6 Zeichen lang sein" });
    }

    await sql.connect(config);

    // Vérifier si l'utilisateur existe déjà
    const checkUser = await sql.query`
      SELECT * FROM Users WHERE Username = ${username}
    `;

    if (checkUser.recordset.length > 0) {
      return res.status(400).json({ message: "Benutzername bereits vergeben" });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insérer nouvel utilisateur
    await sql.query`
      INSERT INTO Users (Username, Password, Email, Role, CreatedAt)
      VALUES (${username}, ${hashedPassword}, ${email || null}, 'user', GETDATE())
    `;

    console.log("✅ Nouvel utilisateur créé:", username);
    res.status(201).json({ message: "Benutzer erfolgreich registriert" });

  } catch (err) {
    console.error("❌ Erreur inscription:", err);
    res.status(500).json({ message: "Fehler bei der Registrierung" });
  }
});

// --- ROUTE DE CONNEXION (LOGIN) ---
app.post("/api/auth/login", async (req, res) => {
  try {
    console.log("🔑 Tentative de connexion:", req.body.username);
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Benutzername und Passwort erforderlich" });
    }

    await sql.connect(config);

    // Chercher l'utilisateur dans la base de données
    const result = await sql.query`
      SELECT * FROM Users WHERE Username = ${username}
    `;

    const user = result.recordset[0];

    if (!user) {
      console.log("❌ Utilisateur non trouvé:", username);
      return res.status(401).json({ message: "Benutzername oder Passwort falsch" });
    }

    // Vérifier le mot de passe avec bcrypt
    const validPassword = await bcrypt.compare(password, user.Password);

    if (!validPassword) {
      console.log("❌ Mot de passe incorrect pour:", username);
      return res.status(401).json({ message: "Benutzername oder Passwort falsch" });
    }

    // Mettre à jour la date de dernière connexion
    await sql.query`
      UPDATE Users SET LastLogin = GETDATE() WHERE UserID = ${user.UserID}
    `;

    // Créer le token JWT
    const token = jwt.sign(
      { id: user.UserID, username: user.Username, role: user.Role },
      JWT_SECRET,
      { expiresIn: "8h" }
    );

    console.log("✅ Connexion réussie:", username);
    res.json({
      token,
      user: { 
        id: user.UserID, 
        username: user.Username, 
        email: user.Email,
        role: user.Role 
      }
    });

  } catch (err) {
    console.error("❌ Erreur connexion:", err);
    res.status(500).json({ message: "Fehler bei der Anmeldung" });
  }
});

// Test route
app.get("/", (req, res) => {
  res.send("API läuft!");
});

// GET all records - PROTÉGÉ
app.get("/api/produktion", authenticateToken, async (req, res) => {
  try {
    await sql.connect(config);
    const result = await sql.query(`
      SELECT TOP 1000
        ProduktionID,
        Jahr,
        Monat,
        [Durchsatz Presse I] AS DurchsatzPresseI,
        [Durchsatz Presse II] AS DurchsatzPresseII,
        [Input UBC-Aufbereitung] AS InputUBC,
        [Material verarbeitet gesamt] AS MaterialGesamt,
        [Menge Bewegungen Abschaum] AS Abschaum
      FROM Produktion
    `);
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// INSERT new record - PROTÉGÉ
app.post("/api/produktion", authenticateToken, async (req, res) => {
  try {
    const {
      Jahr,
      Monat,
      DurchsatzPresseI,
      DurchsatzPresseII,
      InputUBC,
      MaterialGesamt,
      Abschaum,
    } = req.body;

    await sql.connect(config);
    await sql.query`
      INSERT INTO Produktion
      (Jahr, Monat, [Durchsatz Presse I], [Durchsatz Presse II], 
       [Input UBC-Aufbereitung], [Material verarbeitet gesamt], 
       [Menge Bewegungen Abschaum])
      VALUES
      (${Jahr}, ${Monat}, ${DurchsatzPresseI}, ${DurchsatzPresseII},
       ${InputUBC}, ${MaterialGesamt}, ${Abschaum})
    `;

    res.send("Neuer Datensatz erfolgreich hinzugefügt.");
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// UPDATE existing record - PROTÉGÉ
app.put("/api/produktion/:id", authenticateToken, async (req, res) => {
  try {
    const id = req.params.id;
    const {
      Jahr,
      Monat,
      DurchsatzPresseI,
      DurchsatzPresseII,
      InputUBC,
      MaterialGesamt,
      Abschaum,
    } = req.body;

    await sql.connect(config);
    await sql.query`
      UPDATE Produktion SET
        Jahr=${Jahr},
        Monat=${Monat},
        [Durchsatz Presse I]=${DurchsatzPresseI},
        [Durchsatz Presse II]=${DurchsatzPresseII},
        [Input UBC-Aufbereitung]=${InputUBC},
        [Material verarbeitet gesamt]=${MaterialGesamt},
        [Menge Bewegungen Abschaum]=${Abschaum}
      WHERE ProduktionID=${id}
    `;

    res.send("Datensatz erfolgreich aktualisiert.");
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// DELETE record - PROTÉGÉ
app.delete("/api/produktion/:id", authenticateToken, async (req, res) => {
  try {
    const id = req.params.id;
    await sql.connect(config);
    await sql.query`DELETE FROM Produktion WHERE ProduktionID=${id}`;
    res.send("Datensatz erfolgreich gelöscht.");
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server läuft auf Port ${PORT}`));