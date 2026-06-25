CREATE OR REPLACE FUNCTION CalculateMonthlyInstallment (
    p_LoanAmount NUMBER,
    p_InterestRate NUMBER,
    p_Years NUMBER
)
RETURN NUMBER
AS
    v_monthly_rate NUMBER;
    v_months NUMBER;
    v_emi NUMBER;
BEGIN
    v_monthly_rate := p_InterestRate / (12 * 100);
    v_months := p_Years * 12;

    v_emi :=
        (p_LoanAmount * v_monthly_rate *
        POWER(1 + v_monthly_rate, v_months)) /
        (POWER(1 + v_monthly_rate, v_months) - 1);

    RETURN v_emi;
END;
/

-- Test
BEGIN
    DBMS_OUTPUT.PUT_LINE('EMI: ' || CalculateMonthlyInstallment(50000, 10, 5));
END;
/