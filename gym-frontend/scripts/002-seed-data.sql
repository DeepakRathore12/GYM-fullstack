-- Seed data for development and testing

-- Insert sample membership plans
INSERT INTO membership_plans (user_id, name, duration_days, price, description) VALUES
(1, 'Monthly Basic', 30, 49.99, 'Access to gym equipment and basic facilities'),
(1, 'Monthly Premium', 30, 79.99, 'Full access including classes and personal training'),
(1, 'Quarterly Basic', 90, 129.99, '3-month basic membership with 10% discount'),
(1, 'Quarterly Premium', 90, 199.99, '3-month premium membership with 15% discount'),
(1, 'Annual Basic', 365, 499.99, 'Full year basic membership with 20% discount'),
(1, 'Annual Premium', 365, 799.99, 'Full year premium membership with 25% discount');

-- Insert sample members
INSERT INTO members (user_id, name, email, phone, join_date, plan_id, plan_start_date, plan_end_date, status) VALUES
(1, 'John Smith', 'john.smith@email.com', '+1234567890', '2024-01-15', 1, '2024-01-15', '2024-02-14', 'active'),
(1, 'Sarah Johnson', 'sarah.j@email.com', '+1234567891', '2024-01-20', 2, '2024-01-20', '2024-02-19', 'active'),
(1, 'Mike Wilson', 'mike.wilson@email.com', '+1234567892', '2023-12-01', 1, '2023-12-01', '2023-12-31', 'expired'),
(1, 'Emily Davis', 'emily.davis@email.com', '+1234567893', '2024-01-10', 3, '2024-01-10', '2024-04-09', 'active'),
(1, 'David Brown', 'david.brown@email.com', '+1234567894', '2024-01-25', 2, '2024-01-25', '2024-02-24', 'active'),
(1, 'Lisa Garcia', 'lisa.garcia@email.com', '+1234567895', '2023-11-15', 1, '2023-11-15', '2023-12-15', 'expired'),
(1, 'Tom Anderson', 'tom.anderson@email.com', '+1234567896', '2024-01-05', 4, '2024-01-05', '2024-04-04', 'active'),
(1, 'Jennifer Lee', 'jennifer.lee@email.com', '+1234567897', '2024-01-30', 1, '2024-01-30', '2024-02-29', 'active');

-- Insert sample payments
INSERT INTO payments (member_id, plan_id, amount, payment_date, payment_method) VALUES
(1, 1, 49.99, '2024-01-15', 'credit_card'),
(2, 2, 79.99, '2024-01-20', 'cash'),
(3, 1, 49.99, '2023-12-01', 'debit_card'),
(4, 3, 129.99, '2024-01-10', 'credit_card'),
(5, 2, 79.99, '2024-01-25', 'cash'),
(6, 1, 49.99, '2023-11-15', 'credit_card'),
(7, 4, 199.99, '2024-01-05', 'bank_transfer'),
(8, 1, 49.99, '2024-01-30', 'credit_card');
