DECLARE
    CURSOR c3 IS
        SELECT LoanID, InterestRate
        FROM Loans;

BEGIN
    FOR rec IN c3 LOOP
        UPDATE Loans
        SET InterestRate = InterestRate + 1
        WHERE LoanID = rec.LoanID;
    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Loan interest rates updated successfully.');
END;
/