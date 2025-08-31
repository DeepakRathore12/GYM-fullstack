// migrations/20250828123456_create_tokens_table.js
exports.up = function (knex) {
  return knex.schema.createTable("tokens", (table) => {
    table.bigIncrements("id").primary();
    table.bigInteger("user_id").unsigned().notNullable()
      .references("id").inTable("users")
      .onDelete("CASCADE");

    table.text("token").notNullable().unique();
    table.timestamp("created_at").notNullable().defaultTo(knex.fn.now());
    table.timestamp("expires_at").notNullable();

    table.index(["user_id"]);
    table.index(["expires_at"]);
  });
};

exports.down = function (knex) {
  return knex.schema.dropTableIfExists("tokens");
};
