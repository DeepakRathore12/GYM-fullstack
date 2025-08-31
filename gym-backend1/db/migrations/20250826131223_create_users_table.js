exports.up = function (knex) {
    return knex.schema
        .createTable('users', (table) => {
            table.increments('id').unique().notNullable();
            table.string('user_type');
            table.string('user_name');
            table.string('email');
            table.string('mobile_number',15);
            table.string('password');
        });
};

exports.down = function () {

};
