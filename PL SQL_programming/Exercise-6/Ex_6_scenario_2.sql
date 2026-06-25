DECLARE
    CURSOR c2 IS
        SELECT AccountID, Balance
        FROM Accounts;

    v_fee NUMBER := 100;
BEGIN
    FOR rec IN c2 LOOP
        UPDATE Accounts
        SET Balance = Balance - v_fee
        WHERE AccountID = rec.AccountID;
    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Annual fee applied to all accounts.');
END;
/