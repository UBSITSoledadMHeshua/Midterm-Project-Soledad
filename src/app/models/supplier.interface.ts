export interface Supplier {
    id: number;
    supplierName: string;
    location: string;
    email: string;
    contactPerson: string;
    phone: string;
    productsSupplied: string[];
    taxId?: string;
    paymentTerms?: string;
    rating?: number;
    since?: Date;
    website?: string;
    isActive?: boolean;
}