import { authenticator } from "otplib";

export type TotpSecret = {
  readonly secret: string;
  readonly otpauthUrl: string;
  readonly issuer: string;
  readonly accountName: string;
};

export type TotpVerificationOptions = {
  readonly window?: number;
};

export const generateTotpSecret = (issuer: string, accountName: string): TotpSecret => {
  const secret = authenticator.generateSecret();
  return {
    secret,
    issuer,
    accountName,
    otpauthUrl: authenticator.keyuri(accountName, issuer, secret),
  };
};

export const generateTotp = (secret: string): string => authenticator.generate(secret);

export const verifyTotp = (token: string, secret: string, options: TotpVerificationOptions = {}): boolean => {
  const previousWindow = authenticator.options.window;
  authenticator.options = {
    ...authenticator.options,
    window: options.window ?? 1,
  };

  try {
    return authenticator.verify({ token, secret });
  } finally {
    if (previousWindow === undefined) {
      const restoredOptions = { ...authenticator.options };
      delete restoredOptions.window;
      authenticator.options = restoredOptions;
    } else {
      authenticator.options = {
        ...authenticator.options,
        window: previousWindow,
      };
    }
  }
};
