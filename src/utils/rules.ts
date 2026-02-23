type Variables = {
  name: string;
  value: string;
  type: string;
};

type Operators = {
  name: string;
  value: string;
};

export const variables: Variables[] = [
  {
    name: "transaction amount",
    value: "transaction.amount",
    type: "int",
  },
  {
    name: "transaction account balance",
    value: "transaction.account.balance",
    type: "int",
  },
  {
    name: "transaction sender last name",
    value: "transaction.sender.last_name",
    type: "string",
  },
  {
    name: "transaction account name",
    value: "transaction.account_name",
    type: "string",
  },
];

export const operators: Operators[] = [
  {
    name: ">=",
    value: ">=",
  },
  {
    name: "is close match",
    value: "is_close_match",
  },
  {
    name: "=",
    value: "=",
  },
  {
    name: "!=",
    value: "!=",
  },
];

export const operatorsRules = {
  string: ["is_close_match", "=", "!="],
  int: [">=", "=", "!="],
};

// value could be a string (between quotes) or an int (not between quotes) or if not between quotes, it could be a variable name.
// if it's a variable name, it's the type of variable.type
export const checkValueType = (
  value: string,
): { type: string; valid: boolean; error?: string } => {
  // Check if value matches a variable name exactly
  const matchingVariable = variables.find((v) => v.value === value);
  if (matchingVariable) {
    return { type: matchingVariable.type, valid: true };
  }

  // Check if value is between quotes (string)
  if (value.startsWith('"') && value.endsWith('"')) {
    return { type: "string", valid: true };
  }

  // If not between quotes, try to parse as integer
  if (!value.includes('"')) {
    const intValue = parseInt(value, 10);
    if (!isNaN(intValue) && value === intValue.toString()) {
      return { type: "int", valid: true };
    }
    // If it can't be parsed as int and it's not a variable name, it's invalid
    return {
      type: "unknown",
      valid: false,
      error: `"${value}" is invalid. It must be either a variable name, a quoted string, or an integer.`,
    };
  }

  // If it contains quotes but not properly formatted
  return {
    type: "unknown",
    valid: false,
    error: `"${value}" is invalid. Strings must be fully enclosed in double quotes.`,
  };
};

export const validateFormula = (
  variable: string,
  operator: string,
  value: string,
) => {
  // error 1: variable or operator is missing
  if (!variable || !operator || !value) {
    return { valid: false, error: "Variable, operator and value are required" };
  }

  // Find the selected variable to get its type
  const selectedVariable = variables.find((v) => v.value === variable);
  if (!selectedVariable) {
    return { valid: false, error: "Invalid variable selected" };
  }

  // error 2: value is not rightly formatted (string should be between quotes and int should not)
  const valueCheck = checkValueType(value);
  if (!valueCheck.valid) {
    return { valid: false, error: valueCheck.error };
  }

  // error 3: operator must be valid for the variable type (left side)
  const validOperatorsForVariable =
    operatorsRules[selectedVariable.type as keyof typeof operatorsRules];
  if (
    !validOperatorsForVariable ||
    !validOperatorsForVariable.includes(operator)
  ) {
    return {
      valid: false,
      error: `Invalid type for operator "${operator}": can't be applied to value of type ${selectedVariable.type} on the left side`,
    };
  }

  // error 4: operator must be valid for the value type (right side)
  const validOperatorsForValue =
    operatorsRules[valueCheck.type as keyof typeof operatorsRules];
  if (!validOperatorsForValue || !validOperatorsForValue.includes(operator)) {
    return {
      valid: false,
      error: `Invalid type for operator "${operator}": can't be applied to value of type ${valueCheck.type} on the right side`,
    };
  }

  // error 5: value type must match variable type
  if (valueCheck.type !== selectedVariable.type) {
    return {
      valid: false,
      error: `Incompatible types for operator "${operator}": can't be applied to a value of type ${selectedVariable.type} on the left side and a value of type ${valueCheck.type} on the right side`,
    };
  }

  return { valid: true, error: "" };
};
