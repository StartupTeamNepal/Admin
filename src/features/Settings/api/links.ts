import api from "@/shared/api/axiosInstance";

export interface Settings {
  restaurandId: string;
  location: {
    isLocationRestrictionEnabled: boolean;
    latitude: number | null;
    longitude: number | null;
    allowedOrderDistanceMeters: number;
  };

  regional: {
    currencyCode: string;
    currencySymbol: string;
    currencySymbolPosition: "Before" | "After";
    timeZone: string;
    dateFormat: string;
    timeFormat: "12h" | "24h";
  };

  ordering: {
    requireCustomerLoginForOrder: boolean;
    acceptOrders: boolean;
    autoAcceptOrders: boolean;
    minimumOrderAmount: number;
    maxItemsPerOrder: number;
    allowOrderNotes: boolean;
    estimatedPrepTimeMinutes: number;
    allowOrderCancellation: boolean;
  };

  receipt: {
    receiptHeader: string | null;
    receiptFooter: string | null;
    showLogoOnReceipt: boolean;
    showTaxBreakdownOnReceipt: boolean;
    showRestaurantAddressOnReceipt: boolean;
    showOrderNotesOnReceipt: boolean;
    billNumberPrefix: string;
    nextBillNumber: number;
    receiptPrintCopies: number;
    paperSize: string;
  };

  branding: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    defaultThemeMode: "Light" | "Dark";
    coverImageUrl: string | null;
    tagline: string | null;
    facebookUrl: string | null;
    instagramUrl: string | null;
    tikTokUrl: string | null;
    websiteUrl: string | null;
    whatsAppNumber: string | null;
  };

  tableQr: {
    enableQrOrdering: boolean;
    allowOrderingWithoutTable: boolean;
    enableCallWaiter: boolean;
    enableRequestBill: boolean;
    requireTablePin: boolean;
    qrSessionTimeoutMinutes: number;
    autoClearTableOnPayment: boolean;
  };

  domain: {
    customDomain: string | null;
    connectionType: string;
    status: string;
    sslStatus: string;
    forceHttpsRedirect: boolean;
    verificationToken: string | null;
    isTxtVerified: boolean;
    isDnsRoutingVerified: boolean;
    isNameserverVerified: boolean;
    verifiedAt: string | null;
    lastCheckedAt: string | null;
    lastError: string | null;
    dnsInstructions: unknown | null;
  };

  createdAt: string;
  updatedAt: string | null;
}

export interface SettingsResponse {
  success: boolean;
  message: string;
  data: Settings;
  errors: unknown | null;
}

interface UpdateSettingsRequest {
  location ? : Settings["location"];
  regional ? : Settings["regional"];
  ordering ? : Settings["ordering"];
  receipt ? : Settings["receipt"];
  branding ? : Settings["branding"];
  tableQr ? : Settings["tableQr"];
  domain ? : Settings["domain"];
}



//GET 

export const getSettings = async () : Promise<SettingsResponse> => {

    const response = await api.get<SettingsResponse>("/api/admin/v1/settings");
    
    return response.data;
};


// POST

export const updateSettings = async (settingsData: UpdateSettingsRequest) : Promise<SettingsResponse> => {

    const response = await api.put<SettingsResponse>("/api/admin/v1/settings", settingsData);
    
    return response.data;
};

