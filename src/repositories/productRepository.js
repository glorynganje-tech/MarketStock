/* eslint-disable no-undef */
function toProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    unit: row.unit,
    buyPrice: row.buy_price,
    sellPrice: row.sell_price,
    quantity: row.quantity,
    minQuantity: row.min_quantity,
  };
}

function productRepository(db) {
  function findAll() {
    return db.prepare("SELECT * FROM products ORDER BY name").all().map(toProduct);
  }

  function findById(id) {
    return toProduct(db.prepare("SELECT * FROM products WHERE id = ?").get(id));
  }

  function insert(product) {
    const result = db
      .prepare(
        `INSERT INTO products (name, unit, buy_price, sell_price, quantity, min_quantity)
         VALUES (?, ?, ?, ?, ?, ?)`,
      )
      .run(
        product.name,
        product.unit,
        product.buyPrice,
        product.sellPrice,
        product.quantity,
        product.minQuantity,
      );
    return findById(result.lastInsertRowid);
  }

  function update(id, changes) {
    const fields = [];
    const values = [];
    if (changes.sellPrice !== undefined) {
      fields.push("sell_price = ?");
      values.push(changes.sellPrice);
    }
    if (changes.minQuantity !== undefined) {
      fields.push("min_quantity = ?");
      values.push(changes.minQuantity);
    }
    if (fields.length === 0) return findById(id);
    values.push(id);
    db.prepare(`UPDATE products SET ${fields.join(", ")} WHERE id = ?`).run(...values);
    return findById(id);
  }

  function decreaseStock(id, quantity) {
    db.prepare("UPDATE products SET quantity = quantity - ? WHERE id = ?").run(quantity, id);
  }

  return { findAll, findById, insert, update, decreaseStock };
}

module.exports = { productRepository };
