export type BuyerAudience =
  | "individual"
  | "retailer"
  | "wholesaler"
  | "distributor";

export type ProductAvailability = "available" | "enquire" | "unconfirmed";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription?: string;
  description?: string;
  image: string;
  imageAlt: string;
  gallery?: Array<{
    src: string;
    alt: string;
  }>;
  specifications?: ProductSpecification[];
  price?: {
    amount: number;
    currency: "NGN";
    display: string;
  };
  availability?: ProductAvailability;
  audience?: BuyerAudience[];
  featured?: boolean;
  verifiedByOwner: boolean;
}
