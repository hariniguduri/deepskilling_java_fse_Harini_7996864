SET SERVEROUTPUT ON;
CREATE OR REPLACE PROCEDURE AddNewCustomer (
    p_CustomerID IN NUMBER,
    p_Name IN VARCHAR2,
    p_DOB IN DATE,
    p_Balance IN NUMBER
)
AS
BEGIN
    INSERT INTO Customers (
        CustomerID, Name, DOB, Balance, LastModified
    )
    VALUES (
        p_CustomerID, p_Name, p_DOB, p_Balance, SYSDATE
    );

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Customer added successfully.');

EXCEPTION
    WHEN DUP_VAL_ON_INDEX THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Error: Customer ID already exists.');

    WHEN OTHERS THEN
        ROLLBACK;
        DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
END;
/

EXEC AddNewCustomer(3,'David Miller',TO_DATE('1995-08-10','YYYY-MM-DD'),5000);

EXEC AddNewCustomer(1,'Test User',TO_DATE('1990-01-01','YYYY-MM-DD'),3000);