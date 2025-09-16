export interface PrivacyPolicySection {
  readonly id: string;
  readonly title: string;
  readonly content: string;
}

export interface PrivacyPolicyData {
  readonly sections: ReadonlyArray<PrivacyPolicySection>;
}

export type PrivacyPolicySectionType = PrivacyPolicySection;
