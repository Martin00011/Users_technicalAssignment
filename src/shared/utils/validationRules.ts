import type { Rule } from "antd/es/form";

type RuleOptions = {
  field: string;
  min?: number;
  type?: "email" | "url";
};

export const buildRules = ({ field, min, type }: RuleOptions) => {
  const rules: Rule[] = [
    { required: true, message: `${field} is required` },
    { whitespace: true, message: `${field} cannot be empty` },
  ];

  if (min) {
    rules.push({
      min,
      message: `${field} must be at least ${min} characters`,
    });
  }

  if (type) {
    rules.push({
      type,
      message: `Invalid ${field.toLowerCase()}`,
    });
  }

  return rules;
};