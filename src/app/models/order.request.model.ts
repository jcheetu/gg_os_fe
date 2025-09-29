export interface OrderRequest {
    customer_id: string;
    // salesorder_number: string;
    date: string;
    shipment_date: string;
    reference_number: string;
    line_items: any[];
    notes: string;
    billing_address: any;
    shipping_address: any;
    gst_no?: string;
    [key: string]: any; // Allow extra fields like template_id, adjustment, etc.
}
