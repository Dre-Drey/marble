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
