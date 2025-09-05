export interface PrivacyPolicySection {
  id: string;
  title: string;
  content: string;
}

export interface PrivacyPolicyData {
  sections: PrivacyPolicySection[];
}
