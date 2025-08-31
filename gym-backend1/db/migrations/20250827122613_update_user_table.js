exports.up = function (knex) {
    return knex.schema
        .alterTable('users', (table) => {
            table.string('gym_name');
            table.string('gym_address');
            table.string('gym_contact_number',15);
            table.string('provider');
            table.string('provider_id');
            table.timestamps(true, true);
        });
};

exports.down = function () {

};
