import type { Rule } from "antd/es/form";

type RuleOptions = {
  field: string;
  min?: number;
  type?: "email" | "url";
};

export const buildRules = ({ field, min, type }: RuleOptions) => {
  const rules: Rule[] = [
    { required: true, message: `${field} is required` },
    {validator: (_, value) => {
        if (!value || min == undefined) return Promise.resolve();

        const trimmed = value.trim();

        if (trimmed.length < min) {
          return Promise.reject(
            new Error(`${field} must be more than ${min} characters`)
          );
        }
        return Promise.resolve();
    }},
  ];

  if (type) {
    rules.push({
      type,
      message: `Invalid ${field.toLowerCase()}`,
    });
  }

  return rules;
};