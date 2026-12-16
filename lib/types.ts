export interface Address {
  name: string;
  line1: string;
  line2: string;
  city: string;
  state: string;
  zip: string;
}

export const emptyAddress: Address = { name: "", line1: "", line2: "", city: "", state: "", zip: "" };
