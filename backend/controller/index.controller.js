const path = require('path');

const jwt = require('jsonwebtoken');
const secret = "12345678abcd@#&";
const connection = require('../db/config');
let indexController = {};

indexController.renderContactPage = (req, res) => {
  res.render('contact');
};

indexController.renderAboutPage = (req, res) => {
  res.render('about');
};
// Home Page
indexController.renderHomePage = (req, res) => {
  res.render('home');
};

// Signup POST Method
indexController.SignupPostmethod = (req, res) => {
  const { fullname, email, password } = req.body;
  const values = [fullname, email, password];
  const insertQuery = 'INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)';

  connection.query(insertQuery, values, (error) => {
    if (error) {
      res.json({ error: true, message: error.message });
    } else {
      res.json({ error: false, message: 'Signup successfully' });
    }
  });
};
// Login  Users
indexController.LoginPostmethod = async (req, res) => {
  const { email, password } = req.body;

  const values = [email, password];
  const checkUser = "SELECT * FROM users WHERE email = ? AND password = ?";

  connection.query(checkUser, values, (error, record) => {
    if (error) {
      return res.json({ error: true, message: error.message });
    }

    if (record.length === 0) {
      return res.json({ error: true, message: "Invalid Email/Password" });
    }

    const payload = {
      id: record[0].id,
      email: record[0].email,
      fullname: record[0].fullname,
    };

    const token = jwt.sign(payload, secret, { expiresIn: '1d' });


    res.cookie("userToken", token, {
      httpOnly: true,
      maxAge: 86400000, // 1 day
      sameSite: "Lax"
    });

    return res.json({ error: false, message: "Login successful", token });
  });
};
// Change Password
indexController.ChangePasswordPutmethod = (req, res) => {
  let userId = req.userData.id;
  let { currentPassword, newPassword, confirmPassword } = req.body;

  let checkOldPassword = "SELECT password FROM users WHERE id = ?";

  connection.query(checkOldPassword, [userId], (error, record) => {
    if (error) {
      return res.json({ error: true, message: error.message });
    }

    if (record.length === 0) {
      return res.json({ error: true, message: "User not found" });
    }


    if (currentPassword !== record[0].password) {
      return res.json({ error: true, message: "Invalid current password" });
    }

    if (newPassword !== confirmPassword) {
      return res.json({ error: true, message: "Passwords do not match" });
    }

    const updatePassword = "UPDATE users SET password = ? WHERE id = ?";
    const values = [newPassword, userId];

    connection.query(updatePassword, values, (error) => {
      if (error) {
        return res.json({ error: true, message: error.message });
      }

      return res.json({ error: false, message: "Password changed successfully" });
    });
  });
};
// Read Profile Info
indexController.ReadProfileInfo = (req, res) => {
  const { id } = req.userData;
  console.log("User ID from token:", id);
  const sqlQuery = "SELECT * FROM users WHERE id = ?";
  connection.query(sqlQuery, [id], (error, record) => {
    if (error) {
      res.json({ error: true, message: error.message, record });
    } else {
      res.json({ error: false, message: 'Profile info found', record: record, });
    }
  });
};
// Update Profile
indexController.UpdateProfile = (req, res) => {
  const { id } = req.userData;
  const { fullname, email } = req.body;

  const query = "UPDATE users SET fullname = ?, email = ? WHERE id = ?";
  connection.query(query, [fullname, email, id], (err, result) => {
    if (err) {
      return res.json({ error: true, message: err.message });
    }
    res.json({ error: false, message: "Profile updated successfully" });
  });
};
// Fetch indoor plants
indexController.FetchIndoorPlants = (req, res) => {
  const query = "SELECT * FROM plants WHERE category_id = 1";  // 1 = indoor
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching indoor plants:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    res.status(200).json({ plants: results });
  });
};
// Fetch all plants
indexController.fetchAllPlants = (req, res) => {
  const query = "SELECT * FROM plants"; // Fetch all plants
  connection.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching all plants:', err);
      return res.status(500).json({ message: 'Server error' });
    }

    res.status(200).json({ plants: results });
  });
};
// Fetch plants by search keyword

indexController.searchPlants = (req, res) => {
  const searchQuery = req.query.q || "";
  const categoryName = req.query.category || "All";

  // Base query with JOIN
  let query = `
        SELECT p.*, c.name AS category_name 
        FROM plants p
        LEFT JOIN categories c ON p.category_id = c.id
        WHERE (p.name LIKE ? OR p.scientific_name LIKE ?)
    `;
  let params = [`%${searchQuery}%`, `%${searchQuery}%`];

  // Add category filter if not 'All'
  if (categoryName && categoryName !== "All") {
    query += " AND c.name = ?";
    params.push(categoryName);
  }

  connection.query(query, params, (err, results) => {
    if (err) {
      console.error("Error searching plants:", err);
      return res.status(500).json({ message: "Server error" });
    }
    res.status(200).json({ plants: results });
  });
};
// Fetch plant by ID
indexController.getPlantById = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT p.*, c.name AS category_name
    FROM plants p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.id = ?
  `;

  connection.query(query, [id], (err, results) => {
    if (err) {
      console.error("Error fetching plant:", err);
      return res.status(500).json({ message: "Server error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "Plant not found" });
    }

    // results[0] contains the plant + category_name
    return res.status(200).json({ plant: results[0] });
  });
};

// Fetch indoor plants by search keyword
indexController.searchIndoorPlants = (req, res) => {
  const { q } = req.query;
  const sql = `
    SELECT p.*, c.name AS category_name 
    FROM plants p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.category_id = 1 AND p.name LIKE ?
  `;
  connection.query(sql, [`%${q}%`], (err, results) => {
    if (err) return res.status(500).json({ error: true, message: "Database error" });
    res.status(200).json({ plants: results });
  });
};
// ✅ Add item to cart

indexController.AddToCart = (req, res) => {
  const { user_id, plant_id, quantity, amount, image_url } = req.body;

  if (!user_id || !plant_id) {
    return res.status(400).json({ error: "user_id and plant_id are required" });
  }

  const sql = `INSERT INTO cart (user_id, plant_id, quantity, amount, image_url)
               VALUES (?, ?, ?, ?, ?)`;
  connection.query(
    sql,
    [user_id, plant_id, quantity || 1, amount || 0, image_url || ""],
    (err, result) => {
      if (err) {
        console.error("Error adding to cart:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "Added to cart successfully", id: result.insertId });
    }
  );
};

// ✅ Get cart items for a user
indexController.GetCartItems = (req, res) => {
  const { user_id } = req.query; // using query param
  const sql = `
    SELECT c.id, c.quantity, c.amount, c.image_url, p.name, p.rupey
    FROM cart c
    JOIN plants p ON c.plant_id = p.id
    WHERE c.user_id = ?
  `;
  connection.query(sql, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching cart:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
};

// ✅ Remove item from cart
indexController.RemoveFromCart = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM cart WHERE id = ?";

  connection.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error removing from cart:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    res.json({ message: "Item removed successfully" });
  });
};
// ✅ Place order (simple implementation)
indexController.PlaceOrder = (req, res) => {
  const { user_id, address, items, isBuyNow } = req.body;
  // 🟢 items = [{ plant_id, quantity, amount }] अगर buy now से order है

  if (!user_id || !address) {
    return res.status(400).json({ error: "Missing user_id or address" });
  }

  // ✅ Step 1: अगर user ने buy now किया
  if (isBuyNow && items && items.length > 0) {
    const totalAmount = items.reduce((sum, item) => sum + item.amount * item.quantity, 0);

    const orderSql = "INSERT INTO orders (user_id, address, total_amount) VALUES (?, ?, ?)";
    connection.query(orderSql, [user_id, address, totalAmount], (err, result) => {
      if (err) return res.status(500).json({ error: "Database error placing order" });

      const orderId = result.insertId;

      const orderItemsSql = `
        INSERT INTO order_items (order_id, plant_id, quantity, amount)
        VALUES ?
      `;
      const orderItemsData = items.map(item => [orderId, item.plant_id, item.quantity, item.amount]);

      connection.query(orderItemsSql, [orderItemsData], err => {
        if (err) return res.status(500).json({ error: "Error saving order items" });

        res.json({
          success: true,
          message: "✅ Direct Order placed successfully!",
          orderId,
          totalAmount,
        });
      });
    });
  }
  else {
    // ✅ Step 2: अगर user ने cart से order किया
    const getCartSql = "SELECT * FROM cart WHERE user_id = ?";
    connection.query(getCartSql, [user_id], (err, cartItems) => {
      if (err) return res.status(500).json({ error: "Error fetching cart" });
      if (!cartItems || cartItems.length === 0)
        return res.status(400).json({ error: "Cart is empty" });

      const totalAmount = cartItems.reduce((sum, item) => sum + (item.rupey * item.quantity), 0);

      const orderSql = "INSERT INTO orders (user_id, address, total_amount) VALUES (?, ?, ?)";
      connection.query(orderSql, [user_id, address, totalAmount], (err, result) => {
        if (err) return res.status(500).json({ error: "Error placing order" });

        const orderId = result.insertId;
        const orderItemsSql = `
          INSERT INTO order_items (order_id, plant_id, quantity, amount)
          VALUES ?
        `;
        const orderItemsData = cartItems.map(item => [
          orderId,
          item.plant_id,
          item.quantity,
          item.rupey,
        ]);

        connection.query(orderItemsSql, [orderItemsData], err => {
          if (err) return res.status(500).json({ error: "Error saving order items" });

          // ✅ Step 3: केवल selected items हटाओ (optional logic)
          if (req.body.selected_cart_ids && req.body.selected_cart_ids.length > 0) {
            const clearSelectedSql = "DELETE FROM cart WHERE id IN (?)";
            connection.query(clearSelectedSql, [req.body.selected_cart_ids], () => {
              res.json({
                success: true,
                message: "✅ Cart Order placed successfully!",
                orderId,
                totalAmount,
              });
            });
          } else {
            // सारे हटाने हैं
            const clearCartSql = "DELETE FROM cart WHERE user_id = ?";
            connection.query(clearCartSql, [user_id], () => {
              res.json({
                success: true,
                message: "✅ Full Cart Order placed successfully!",
                orderId,
                totalAmount,
              });
            });
          }
        });
      });
    });
  }
};

//PlaceOrder

indexController.CreateOrder = (req, res) => {
  const { user_id, address } = req.body;

  if (!user_id || !address) {
    return res.status(400).json({ error: "Missing user_id or address" });
  }

  const getCartSql = "SELECT * FROM cart WHERE user_id = ?";
  connection.query(getCartSql, [user_id], (err, cartItems) => {
    if (err) {
      console.error("Error fetching cart:", err);
      return res.status(500).json({ error: "Database error while fetching cart" });
    }

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    const totalAmount = cartItems.reduce((sum, item) => {
      const price = Number(item.amount || item.rupey || 0);
      return sum + price * (item.quantity || 1);
    }, 0);

    const orderSql = "INSERT INTO orders (user_id, address, total_amount) VALUES (?, ?, ?)";
    connection.query(orderSql, [user_id, address, totalAmount], (err, result) => {
      if (err) {
        console.error("Error placing order:", err);
        return res.status(500).json({ error: "Database error while placing order" });
      }

      const orderId = result.insertId;

      const orderItemsSql = `
        INSERT INTO order_items (order_id, plant_id, quantity, amount)
        VALUES ?
      `;
      const orderItemsData = cartItems.map(item => [
        orderId,
        item.plant_id || item.product_id,
        item.quantity,
        item.amount
      ]);

      connection.query(orderItemsSql, [orderItemsData], (err) => {
        if (err) {
          console.error("Error inserting order items:", err);
          return res.status(500).json({ error: "Database error while saving order items" });
        }

        // ✅ Sirf selected cart items delete karo
        const selectedCartIds = req.body.selected_cart_ids || [];

        if (selectedCartIds.length > 0) {
          const clearCartSql = "DELETE FROM cart WHERE id IN (?)";
          connection.query(clearCartSql, [selectedCartIds], (err) => {
            if (err) console.error("Error deleting selected cart items:", err);
          });
        } else {
          // Agar buy now ya full checkout hai
          const clearCartSql = "DELETE FROM cart WHERE user_id = ?";
          connection.query(clearCartSql, [user_id], (err) => {
            if (err) console.error("Error clearing full cart:", err);
          });
        }

        res.json({
          success: true,
          message: "Order placed successfully!",
          orderId,
          totalAmount,
        });
      });
    });
  });

};
// ✅ Get all orders with order items for a specific user
indexController.GetUserOrders = (req, res) => {
  const { user_id } = req.params;

  const sql = `
    SELECT 
      o.id AS order_id,
      o.address,
      o.total_amount,
      o.status,
      o.created_at,
      oi.plant_id,
      oi.quantity,
      oi.amount,
      p.name AS plant_name,
      p.image_url
    FROM orders o
    JOIN order_items oi ON o.id = oi.order_id
    JOIN plants p ON oi.plant_id = p.id
    WHERE o.user_id = ?
    ORDER BY o.id DESC
  `;

  connection.query(sql, [user_id], (err, results) => {
    if (err) {
      console.error("Error fetching user orders:", err);
      return res.status(500).json({ error: "Database error while fetching orders" });
    }

    // ✅ Group orders by order_id
    const groupedOrders = {};
    results.forEach(row => {
      if (!groupedOrders[row.order_id]) {
        groupedOrders[row.order_id] = {
          id: row.order_id,
          address: row.address,
          total_amount: row.total_amount,
          status: row.status,
          created_at: row.created_at,
          items: [],
        };
      }
      groupedOrders[row.order_id].items.push({
        plant_id: row.plant_id,
        plant_name: row.plant_name,
        image_url: row.image_url,
        quantity: row.quantity,
        amount: row.amount,
      });
    });

    res.json(Object.values(groupedOrders));
  });
};


// Admin - Fetch All Users
indexController.FetchAllUsers = (req, res) => {
  const sqlQuery = "SELECT * FROM users";

  connection.query(sqlQuery, (error, record) => {

    if (error) {
      res.json({ error: true, message: error.message, record });
    } else {
      res.json({ error: false, message: 'All users fetched successfully', record });
    }
  });
};
// Admin - Add New Plants
indexController.AddNewPlants = async (req, res) => {
  try {
    const {
      name,
      scientific_name,
      description,
      category_id,
      sunlight_requirement,
      watering_frequency,
      temperature_range,
      rupey
    } = req.body;

    if (!name || !category_id) {
      return res.status(400).json({ error: true, message: "Name and Category ID are required" });
    }

    let image_url = null;

    if (req.files && req.files.image) {
      const image = req.files.image;
      const imageName = Date.now() + '_' + image.name;
      const uploadPath = path.join(__dirname, '..', 'public/images', imageName);

      await image.mv(uploadPath);
      image_url = `/images/${imageName}`;
    }

    // ✅ Properly handle rupey
    const rupeyValue = rupey !== undefined && rupey !== null && rupey !== '' ? Number(rupey) : 0;

    const sql = `
      INSERT INTO plants 
      (name, scientific_name, description, category_id, sunlight_requirement, watering_frequency, temperature_range, rupey, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      name,
      scientific_name || null,
      description || null,
      category_id,
      sunlight_requirement || null,
      watering_frequency || null,
      temperature_range || null,
      rupeyValue,   // ✅ use proper number
      image_url
    ];

    connection.query(sql, values, (error, result) => {
      if (error) {
        console.error("Database error:", error);
        return res.status(500).json({ error: true, message: "Database error" });
      }

      return res.status(201).json({ error: false, message: "Plant added successfully" });
    });

  } catch (err) {
    console.error("Server error:", err);
    return res.status(500).json({ error: true, message: "Server error" });
  }
};






module.exports = indexController;  
