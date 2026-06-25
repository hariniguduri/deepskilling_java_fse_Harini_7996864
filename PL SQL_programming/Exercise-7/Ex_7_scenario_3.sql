CREATE OR REPLACE PACKAGE AccountOperations AS

    PROCEDURE OpenAccount(
        p_AccountID NUMBER,
        p_CustomerID NUMBER,
        p_Type VARCHAR2,
        p_Balance NUMBER
    );

    PROCEDURE CloseAccount(
        p_AccountID NUMBER
    );

    FUNCTION GetTotalBalance(
        p_CustomerID NUMBER
    ) RETURN NUMBER;

END AccountOperations;
/


CREATE OR REPLACE PACKAGE BODY AccountOperations AS

    PROCEDURE OpenAccount(
        p_AccountID NUMBER,
        p_CustomerID NUMBER,
        p_Type VARCHAR2,
        p_Balance NUMBER
    ) IS
    BEGIN
        INSERT INTO Accounts (
            AccountID,
            CustomerID,
            AccountType,
            Balance,
            LastModified
        )
        VALUES (
            p_AccountID,
            p_CustomerID,
            p_Type,
            p_Balance,
            SYSDATE
        );
    END;


    PROCEDURE CloseAccount(
        p_AccountID NUMBER
    ) IS
    BEGIN
        DELETE FROM Accounts
        WHERE AccountID = p_AccountID;
    END;


    FUNCTION GetTotalBalance(
        p_CustomerID NUMBER
    ) RETURN NUMBER IS
        v_total NUMBER;
    BEGIN
        SELECT NVL(SUM(Balance),0)
        INTO v_total
        FROM Accounts
        WHERE CustomerID = p_CustomerID;

        RETURN v_total;
    END;

END AccountOperations;
/

BEGIN
    AccountOperations.OpenAccount(10,1,'Savings',2000);
END;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE(AccountOperations.GetTotalBalance(1));
END;
/