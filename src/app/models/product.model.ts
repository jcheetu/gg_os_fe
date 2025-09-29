export interface CustomField {
    label: string;
    value: string;
}

export interface Product {
    item_id: string;
    name: string;
    description: string;
    rate: number;
    can_be_sold: boolean;
    image_name?: string;
    quantity: number;
    unit?: string;
    custom_fields?: CustomField[]; // ✅ Added correctly
    status: string;
}

export interface CartItem extends Product {
    quantityInput?: number;
    clicked?: boolean;
}


export interface Cart {
    cartItem: CartItem[]
}