CREATE OR REPLACE PACKAGE CustomerManagement AS

    PROCEDURE AddCustomer(
        p_ID NUMBER,
        p_Name VARCHAR2,
        p_DOB DATE,
        p_Balance NUMBER
    );

    PROCEDURE UpdateCustomer(
        p_ID NUMBER,
        p_Balance NUMBER
    );

    FUNCTION GetCustomerBalance(
        p_ID NUMBER
    ) RETURN NUMBER;

END CustomerManagement;
/

CREATE OR REPLACE PACKAGE BODY CustomerManagement AS

    PROCEDURE AddCustomer(
        p_ID NUMBER,
        p_Name VARCHAR2,
        p_DOB DATE,
        p_Balance NUMBER
    ) IS
    BEGIN
        INSERT INTO Customers (
            CustomerID,
            Name,
            DOB,
            Balance,
            LastModified
        )
        VALUES (
            p_ID,
            p_Name,
            p_DOB,
            p_Balance,
            SYSDATE
        );
    END;


    PROCEDURE UpdateCustomer(
        p_ID NUMBER,
        p_Balance NUMBER
    ) IS
    BEGIN
        UPDATE Customers
        SET Balance = p_Balance,
            LastModified = SYSDATE
        WHERE CustomerID = p_ID;
    END;


    FUNCTION GetCustomerBalance(
        p_ID NUMBER
    ) RETURN NUMBER IS
        v_balance NUMBER;
    BEGIN
        SELECT Balance
        INTO v_balance
        FROM Customers
        WHERE CustomerID = p_ID;

        RETURN v_balance;
    END;

END CustomerManagement;
/
BEGIN
    CustomerManagement.AddCustomer(10,'NewUser',TO_DATE('2000-01-01','YYYY-MM-DD'),5000);
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE(CustomerManagement.GetCustomerBalance(3));
END;
/