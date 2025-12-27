const db = require("../config/db");

/* ================= GET USER PROFILE ================= */
exports.getProfile = (req, res) => {
  const userId = req.user.id; // From auth middleware

  // First check if user_profiles table exists
  const checkTableSql = "SHOW TABLES LIKE 'user_profiles'";
  
  db.query(checkTableSql, (err, tables) => {
    if (err) {
      console.error("Error checking table:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (tables.length === 0) {
      // Table doesn't exist, return empty profile
      return res.json({
        success: true,
        profile: {
          name: "",
          email: "",
          phone: "",
          location: "",
          farmSize: "",
          crops: [],
          profileImage: null,
          farmDetails: {
            soilType: "",
            irrigationType: "",
            experience: "",
            annualYield: ""
          },
          notifications: true
        }
      });
    }

    // Get user data from users table
    const getUserSql = "SELECT name, email, phone, location FROM users WHERE user_id = ?";
    
    db.query(getUserSql, [userId], (err, userResults) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (userResults.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = userResults[0];

      // Get profile data
      const getProfileSql = "SELECT * FROM user_profiles WHERE user_id = ?";
      
      db.query(getProfileSql, [userId], (err, profileResults) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        let profile = {};
        
        if (profileResults.length > 0) {
          profile = profileResults[0];
          
          // Parse JSON fields
          try {
            profile.crops = profile.crops ? JSON.parse(profile.crops) : [];
          } catch (e) {
            profile.crops = [];
          }
          
          try {
            profile.farmDetails = profile.farm_details ? JSON.parse(profile.farm_details) : {};
          } catch (e) {
            profile.farmDetails = {};
          }
        }

        // Combine user and profile data
        const responseData = {
          name: user.name,
          email: user.email,
          phone: profile.phone || user.phone || "",
          location: profile.location || user.location || "",
          farmSize: profile.farm_size || "",
          crops: profile.crops || [],
          profileImage: profile.profile_image || null,
          farmDetails: profile.farmDetails || {
            soilType: "",
            irrigationType: "",
            experience: "",
            annualYield: ""
          },
          notifications: profile.notifications !== undefined ? (profile.notifications === 1) : true
        };

        res.json({
          success: true,
          profile: responseData
        });
      });
    });
  });
};

/* ================= UPDATE USER PROFILE ================= */
exports.updateProfile = (req, res) => {
  const userId = req.user.id;
  const {
    name,
    phone,
    location,
    farmSize,
    crops,
    farmDetails,
    notifications
  } = req.body;

  // Start transaction manually
  db.query('START TRANSACTION', (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Update users table
    const updateUserSql = `
      UPDATE users 
      SET name = ?, phone = ?, location = ?
      WHERE user_id = ?
    `;

    db.query(updateUserSql, [name, phone, location, userId], (err) => {
      if (err) {
        // Rollback transaction
        return db.query('ROLLBACK', () => {
          res.status(500).json({ error: err.message });
        });
      }

      // Check if profile exists
      const checkProfileSql = "SELECT * FROM user_profiles WHERE user_id = ?";
      
      db.query(checkProfileSql, [userId], (err, results) => {
        if (err) {
          // Rollback transaction
          return db.query('ROLLBACK', () => {
            res.status(500).json({ error: err.message });
          });
        }

        const cropsJson = JSON.stringify(crops || []);
        const farmDetailsJson = JSON.stringify(farmDetails || {});
        const notificationsValue = notifications ? 1 : 0;

        if (results.length === 0) {
          // Create new profile
          const insertProfileSql = `
            INSERT INTO user_profiles 
            (user_id, farm_size, crops, farm_details, notifications, phone, location)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `;

          db.query(
            insertProfileSql,
            [
              userId,
              farmSize,
              cropsJson,
              farmDetailsJson,
              notificationsValue,
              phone,
              location
            ],
            (err) => {
              if (err) {
                // Rollback transaction
                return db.query('ROLLBACK', () => {
                  res.status(500).json({ error: err.message });
                });
              }
              
              // Commit transaction
              db.query('COMMIT', (err) => {
                if (err) {
                  // Rollback transaction
                  return db.query('ROLLBACK', () => {
                    res.status(500).json({ error: err.message });
                  });
                }
                res.json({ success: true, message: "Profile created successfully" });
              });
            }
          );
        } else {
          // Update existing profile
          const updateProfileSql = `
            UPDATE user_profiles 
            SET 
              farm_size = ?,
              crops = ?,
              farm_details = ?,
              notifications = ?,
              phone = ?,
              location = ?,
              updated_at = CURRENT_TIMESTAMP
            WHERE user_id = ?
          `;

          db.query(
            updateProfileSql,
            [
              farmSize,
              cropsJson,
              farmDetailsJson,
              notificationsValue,
              phone,
              location,
              userId
            ],
            (err) => {
              if (err) {
                // Rollback transaction
                return db.query('ROLLBACK', () => {
                  res.status(500).json({ error: err.message });
                });
              }
              
              // Commit transaction
              db.query('COMMIT', (err) => {
                if (err) {
                  // Rollback transaction
                  return db.query('ROLLBACK', () => {
                    res.status(500).json({ error: err.message });
                  });
                }
                res.json({ success: true, message: "Profile updated successfully" });
              });
            }
          );
        }
      });
    });
  });
};

/* ================= UPDATE PROFILE IMAGE ================= */
exports.updateProfileImage = (req, res) => {
  const userId = req.user.id;
  const { profileImage } = req.body;

  if (!profileImage) {
    return res.status(400).json({ message: "Image data required" });
  }

  // Check if profile exists
  const checkSql = "SELECT * FROM user_profiles WHERE user_id = ?";
  
  db.query(checkSql, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      // Create profile with image
      const insertSql = `
        INSERT INTO user_profiles (user_id, profile_image)
        VALUES (?, ?)
      `;
      
      db.query(insertSql, [userId, profileImage], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ success: true, message: "Profile image saved" });
      });
    } else {
      // Update existing profile image
      const updateSql = `
        UPDATE user_profiles 
        SET profile_image = ?, updated_at = CURRENT_TIMESTAMP
        WHERE user_id = ?
      `;
      
      db.query(updateSql, [profileImage, userId], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ success: true, message: "Profile image updated" });
      });
    }
  });
};