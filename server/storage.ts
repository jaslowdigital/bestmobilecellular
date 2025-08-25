import { 
  type Carrier, 
  type InsertCarrier,
  type WirelessPlan,
  type InsertWirelessPlan,
  type Region,
  type InsertRegion,
  type AffiliateTracking,
  type InsertAffiliateTracking,
  type CarrierWithPlans,
  type PlanWithCarrier
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Carrier operations
  getCarriers(): Promise<Carrier[]>;
  getCarrierById(id: string): Promise<Carrier | undefined>;
  getCarrierByName(name: string): Promise<Carrier | undefined>;
  createCarrier(carrier: InsertCarrier): Promise<Carrier>;
  getCarriersWithPlans(): Promise<CarrierWithPlans[]>;

  // Plan operations
  getPlans(): Promise<WirelessPlan[]>;
  getPlanById(id: string): Promise<WirelessPlan | undefined>;
  getPlansByCarrierId(carrierId: string): Promise<WirelessPlan[]>;
  createPlan(plan: InsertWirelessPlan): Promise<WirelessPlan>;
  getPlansWithCarriers(): Promise<PlanWithCarrier[]>;
  getFilteredPlans(filters: PlanFilters): Promise<PlanWithCarrier[]>;

  // Region operations
  getRegionByZip(zipCode: string): Promise<Region | undefined>;
  createRegion(region: InsertRegion): Promise<Region>;

  // Affiliate tracking
  trackAffiliateClick(carrierId: string, planId?: string): Promise<void>;
  getAffiliateStats(): Promise<AffiliateTracking[]>;
}

export interface PlanFilters {
  priceMin?: number;
  priceMax?: number;
  dataAmounts?: string[];
  networkTypes?: string[];
  carrierTypes?: string[];
  hostNetworks?: string[];
  isUnlimited?: boolean;
  contractRequired?: boolean;
  sortBy?: 'price' | 'data' | 'popularity';
  sortOrder?: 'asc' | 'desc';
}

export class MemStorage implements IStorage {
  private carriers: Map<string, Carrier>;
  private plans: Map<string, WirelessPlan>;
  private regions: Map<string, Region>;
  private affiliateTracking: Map<string, AffiliateTracking>;

  constructor() {
    this.carriers = new Map();
    this.plans = new Map();
    this.regions = new Map();
    this.affiliateTracking = new Map();
    
    // Initialize with real data from web research
    this.initializeData();
  }

  private async initializeData() {
    // Initialize carriers based on web research
    const carriersData: InsertCarrier[] = [
      {
        name: "TextNow",
        type: "MVNO",
        hostNetwork: "T-Mobile",
        description: "Free wireless service with 1GB data for essential apps",
        website: "https://www.textnow.com",
        affiliateUrl: "https://www.textnow.com/affiliate",
        commission: "Free tier - advertising revenue",
        networkColor: "#E20074"
      },
      {
        name: "US Mobile",
        type: "MVNO", 
        hostNetwork: "Multi-Network",
        description: "Flexible multi-network MVNO with competitive pricing",
        website: "https://www.usmobile.com",
        affiliateUrl: "https://www.usmobile.com/affiliate",
        commission: "$30 per sign-up",
        networkColor: "#3B82F6"
      },
      {
        name: "Tello Mobile",
        type: "MVNO",
        hostNetwork: "T-Mobile", 
        description: "Month-to-month T-Mobile MVNO with flexible plans",
        website: "https://tello.com",
        affiliateUrl: "https://tello.com/affiliate",
        commission: "Variable commission",
        networkColor: "#E20074"
      },
      {
        name: "Mint Mobile",
        type: "MVNO",
        hostNetwork: "T-Mobile",
        description: "Prepaid plans with annual payment discounts",
        website: "https://www.mintmobile.com", 
        affiliateUrl: "https://www.mintmobile.com/affiliate",
        commission: "$20 per order",
        networkColor: "#E20074"
      },
      {
        name: "Visible",
        type: "MVNO",
        hostNetwork: "Verizon",
        description: "Verizon's digital-first unlimited plans",
        website: "https://www.visible.com",
        affiliateUrl: "https://www.visible.com/affiliate", 
        commission: "Variable commission",
        networkColor: "#EE1515"
      },
      {
        name: "Cricket Wireless",
        type: "MVNO",
        hostNetwork: "AT&T",
        description: "AT&T-owned prepaid service with physical stores",
        website: "https://www.cricketwireless.com",
        affiliateUrl: "https://www.cricketwireless.com/affiliate",
        commission: "Variable commission",
        networkColor: "#00A8E6"
      },
      {
        name: "Metro by T-Mobile",
        type: "MVNO", 
        hostNetwork: "T-Mobile",
        description: "T-Mobile's prepaid brand with 5-year price guarantee",
        website: "https://www.metrobyt-mobile.com",
        affiliateUrl: "https://www.metrobyt-mobile.com/affiliate",
        commission: "Variable commission",
        networkColor: "#E20074"
      },
      {
        name: "Consumer Cellular",
        type: "MVNO",
        hostNetwork: "AT&T",
        description: "Senior-focused carrier with AARP discounts",
        website: "https://www.consumercellular.com",
        affiliateUrl: "https://www.consumercellular.com/affiliate",
        commission: "Variable commission",
        networkColor: "#00A8E6"
      },
      {
        name: "Spectrum Mobile",
        type: "MVNO",
        hostNetwork: "Verizon",
        description: "For Spectrum internet customers only",
        website: "https://www.spectrum.com/mobile",
        affiliateUrl: "https://www.spectrum.com/mobile/affiliate",
        commission: "Variable commission",
        networkColor: "#EE1515"
      },
      {
        name: "Xfinity Mobile",
        type: "MVNO",
        hostNetwork: "Verizon", 
        description: "For Comcast Xfinity customers only",
        website: "https://www.xfinity.com/mobile",
        affiliateUrl: "https://www.xfinity.com/mobile/affiliate",
        commission: "Variable commission", 
        networkColor: "#EE1515"
      }
    ];

    // Create carriers
    for (const carrierData of carriersData) {
      await this.createCarrier(carrierData);
    }

    // Initialize plans with real pricing data from web research
    const carriers = Array.from(this.carriers.values());
    const plansData: Omit<InsertWirelessPlan, 'carrierId'>[] = [
      // TextNow
      {
        name: "Free Plan",
        price: 0,
        dataAmount: "1GB",
        isUnlimited: false,
        networkType: "5G",
        features: ["1GB free data for essential apps", "Unlimited talk & text", "Email, maps, finance, rideshare apps"],
        restrictions: ["Limited to essential apps only"],
        isPromotional: false,
        contractRequired: false,
        contractLength: "None",
        hotspotIncluded: false,
        affiliateUrl: "https://www.textnow.com/signup",
        priority: 100
      },
      // US Mobile 
      {
        name: "2GB By the Gig",
        price: 1000,
        dataAmount: "2GB", 
        isUnlimited: false,
        networkType: "5G",
        features: ["2GB high-speed data", "Unlimited talk & text", "Switch between Verizon, AT&T, T-Mobile", "No activation fees"],
        restrictions: ["$2 fee per network switch"],
        isPromotional: false,
        contractRequired: false,
        contractLength: "None",
        hotspotIncluded: true,
        affiliateUrl: "https://www.usmobile.com/plans",
        priority: 95
      },
      // Tello Mobile plans
      {
        name: "1GB Plan",
        price: 900,
        dataAmount: "1GB",
        isUnlimited: false, 
        networkType: "5G",
        features: ["1GB high-speed data", "Unlimited talk & text", "Month-to-month flexibility", "T-Mobile 5G network"],
        restrictions: [],
        isPromotional: false,
        contractRequired: false,
        contractLength: "None",
        hotspotIncluded: false,
        affiliateUrl: "https://tello.com/buy/custom_plans",
        priority: 90
      },
      {
        name: "2GB Plan", 
        price: 1000,
        dataAmount: "2GB",
        isUnlimited: false,
        networkType: "5G", 
        features: ["2GB high-speed data", "Unlimited talk & text", "Month-to-month flexibility", "T-Mobile 5G network"],
        restrictions: [],
        isPromotional: false,
        contractRequired: false,
        contractLength: "None", 
        hotspotIncluded: false,
        affiliateUrl: "https://tello.com/buy/custom_plans",
        priority: 85
      },
      {
        name: "5GB Plan",
        price: 1400,
        dataAmount: "5GB",
        isUnlimited: false,
        networkType: "5G",
        features: ["5GB high-speed data", "Unlimited talk & text", "Month-to-month flexibility", "T-Mobile 5G network"],
        restrictions: [],
        isPromotional: false,
        contractRequired: false,
        contractLength: "None",
        hotspotIncluded: true,
        affiliateUrl: "https://tello.com/buy/custom_plans",
        priority: 80
      },
      // Mint Mobile promotional
      {
        name: "Unlimited Plan (Promo)",
        price: 1500,
        originalPrice: 3000,
        dataAmount: "Unlimited",
        isUnlimited: true,
        networkType: "5G",
        features: ["Unlimited data, talk & text", "T-Mobile 5G network access", "Mobile hotspot included"],
        restrictions: ["Requires annual payment ($180)"],
        isPromotional: true,
        promotionalNote: "Limited time - normally $30/month", 
        contractRequired: true,
        contractLength: "Annual",
        hotspotIncluded: true,
        affiliateUrl: "https://www.mintmobile.com/plans",
        priority: 98
      },
      // Visible
      {
        name: "Visible Basic",
        price: 2500,
        dataAmount: "Unlimited", 
        isUnlimited: true,
        networkType: "5G",
        features: ["Unlimited data on Verizon network", "Taxes and fees included", "Unlimited mobile hotspot (5Mbps)", "No family plans needed"],
        restrictions: [],
        isPromotional: false,
        contractRequired: false,
        contractLength: "None",
        hotspotIncluded: true,
        hotspotDetails: "Unlimited at 5Mbps",
        affiliateUrl: "https://www.visible.com/plans",
        priority: 88
      },
      // Cricket Wireless
      {
        name: "Select Unlimited",
        price: 3000,
        dataAmount: "Unlimited",
        isUnlimited: true, 
        networkType: "5G",
        features: ["Unlimited data, talk & text", "AT&T 5G network access", "Physical store support"],
        restrictions: ["$5 autopay discount applied"],
        isPromotional: true,
        promotionalNote: "$15/month for first 3 months when bringing your phone",
        contractRequired: false,
        contractLength: "None", 
        hotspotIncluded: false,
        affiliateUrl: "https://www.cricketwireless.com/plans",
        priority: 75
      }
    ];

    // Create plans for each carrier
    const textNow = carriers.find(c => c.name === "TextNow");
    const usMobile = carriers.find(c => c.name === "US Mobile");
    const tello = carriers.find(c => c.name === "Tello Mobile"); 
    const mint = carriers.find(c => c.name === "Mint Mobile");
    const visible = carriers.find(c => c.name === "Visible");
    const cricket = carriers.find(c => c.name === "Cricket Wireless");

    if (textNow) {
      await this.createPlan({ ...plansData[0], carrierId: textNow.id });
    }
    if (usMobile) {
      await this.createPlan({ ...plansData[1], carrierId: usMobile.id });
    }
    if (tello) {
      await this.createPlan({ ...plansData[2], carrierId: tello.id });
      await this.createPlan({ ...plansData[3], carrierId: tello.id });
      await this.createPlan({ ...plansData[4], carrierId: tello.id });
    }
    if (mint) {
      await this.createPlan({ ...plansData[5], carrierId: mint.id });
    }
    if (visible) {
      await this.createPlan({ ...plansData[6], carrierId: visible.id });
    }
    if (cricket) {
      await this.createPlan({ ...plansData[7], carrierId: cricket.id });
    }
  }

  // Carrier operations
  async getCarriers(): Promise<Carrier[]> {
    return Array.from(this.carriers.values());
  }

  async getCarrierById(id: string): Promise<Carrier | undefined> {
    return this.carriers.get(id);
  }

  async getCarrierByName(name: string): Promise<Carrier | undefined> {
    return Array.from(this.carriers.values()).find(c => c.name === name);
  }

  async createCarrier(insertCarrier: InsertCarrier): Promise<Carrier> {
    const id = randomUUID();
    const carrier: Carrier = { 
      ...insertCarrier, 
      id,
      hostNetwork: insertCarrier.hostNetwork ?? null,
      description: insertCarrier.description ?? null,
      website: insertCarrier.website ?? null,
      affiliateUrl: insertCarrier.affiliateUrl ?? null,
      commission: insertCarrier.commission ?? null,
      logo: insertCarrier.logo ?? null,
      networkColor: insertCarrier.networkColor ?? null
    };
    this.carriers.set(id, carrier);
    return carrier;
  }

  async getCarriersWithPlans(): Promise<CarrierWithPlans[]> {
    const carriers = await this.getCarriers();
    const result: CarrierWithPlans[] = [];
    
    for (const carrier of carriers) {
      const plans = await this.getPlansByCarrierId(carrier.id);
      result.push({ ...carrier, plans });
    }
    
    return result;
  }

  // Plan operations
  async getPlans(): Promise<WirelessPlan[]> {
    return Array.from(this.plans.values());
  }

  async getPlanById(id: string): Promise<WirelessPlan | undefined> {
    return this.plans.get(id);
  }

  async getPlansByCarrierId(carrierId: string): Promise<WirelessPlan[]> {
    return Array.from(this.plans.values()).filter(p => p.carrierId === carrierId);
  }

  async createPlan(insertPlan: InsertWirelessPlan): Promise<WirelessPlan> {
    const id = randomUUID();
    const plan: WirelessPlan = {
      ...insertPlan,
      id,
      originalPrice: insertPlan.originalPrice ?? null,
      isUnlimited: insertPlan.isUnlimited ?? null,
      features: insertPlan.features ?? null,
      restrictions: insertPlan.restrictions ?? null,
      promotionalNote: insertPlan.promotionalNote ?? null,
      contractRequired: insertPlan.contractRequired ?? null,
      contractLength: insertPlan.contractLength ?? null,
      isPromotional: insertPlan.isPromotional ?? null,
      priority: insertPlan.priority ?? null
    };
    this.plans.set(id, plan);
    return plan;
  }

  async getPlansWithCarriers(): Promise<PlanWithCarrier[]> {
    const plans = await this.getPlans();
    const result: PlanWithCarrier[] = [];
    
    for (const plan of plans) {
      const carrier = await this.getCarrierById(plan.carrierId);
      if (carrier) {
        result.push({ ...plan, carrier });
      }
    }
    
    return result;
  }

  async getFilteredPlans(filters: PlanFilters): Promise<PlanWithCarrier[]> {
    let plans = await this.getPlansWithCarriers();

    // Apply filters
    if (filters.priceMin !== undefined) {
      plans = plans.filter(p => p.price >= filters.priceMin!);
    }
    if (filters.priceMax !== undefined) {
      plans = plans.filter(p => p.price <= filters.priceMax!);
    }
    if (filters.dataAmounts && filters.dataAmounts.length > 0) {
      plans = plans.filter(p => filters.dataAmounts!.includes(p.dataAmount));
    }
    if (filters.networkTypes && filters.networkTypes.length > 0) {
      plans = plans.filter(p => filters.networkTypes!.includes(p.networkType));
    }
    if (filters.carrierTypes && filters.carrierTypes.length > 0) {
      plans = plans.filter(p => filters.carrierTypes!.includes(p.carrier.type));
    }
    if (filters.hostNetworks && filters.hostNetworks.length > 0) {
      plans = plans.filter(p => p.carrier.hostNetwork && filters.hostNetworks!.includes(p.carrier.hostNetwork));
    }
    if (filters.isUnlimited !== undefined) {
      plans = plans.filter(p => p.isUnlimited === filters.isUnlimited);
    }
    if (filters.contractRequired !== undefined) {
      plans = plans.filter(p => p.contractRequired === filters.contractRequired);
    }

    // Apply sorting
    if (filters.sortBy) {
      plans.sort((a, b) => {
        let comparison = 0;
        switch (filters.sortBy) {
          case 'price':
            comparison = a.price - b.price;
            break;
          case 'data':
            if (a.isUnlimited && !b.isUnlimited) comparison = 1;
            else if (!a.isUnlimited && b.isUnlimited) comparison = -1;
            else comparison = a.dataAmount.localeCompare(b.dataAmount);
            break;
          case 'popularity':
            comparison = (b.priority || 0) - (a.priority || 0);
            break;
        }
        return filters.sortOrder === 'desc' ? -comparison : comparison;
      });
    } else {
      // Default sort by priority (featured plans first), then by price
      plans.sort((a, b) => {
        const priorityDiff = (b.priority || 0) - (a.priority || 0);
        if (priorityDiff !== 0) return priorityDiff;
        return a.price - b.price;
      });
    }

    return plans;
  }

  // Region operations
  async getRegionByZip(zipCode: string): Promise<Region | undefined> {
    return this.regions.get(zipCode);
  }

  async createRegion(insertRegion: InsertRegion): Promise<Region> {
    const id = randomUUID();
    const region: Region = {
      ...insertRegion,
      id,
      verizonCoverage: insertRegion.verizonCoverage ?? null,
      tmobileCoverage: insertRegion.tmobileCoverage ?? null,
      attCoverage: insertRegion.attCoverage ?? null
    };
    this.regions.set(insertRegion.zipCode, region);
    return region;
  }

  // Affiliate tracking
  async trackAffiliateClick(carrierId: string, planId?: string): Promise<void> {
    const key = planId ? `${carrierId}-${planId}` : carrierId;
    const existing = this.affiliateTracking.get(key);
    
    if (existing) {
      existing.clickCount = (existing.clickCount || 0) + 1;
      existing.lastClicked = new Date().toISOString();
    } else {
      const id = randomUUID();
      const tracking: AffiliateTracking = {
        id,
        carrierId,
        planId: planId || null,
        clickCount: 1,
        conversions: 0,
        revenue: 0,
        lastClicked: new Date().toISOString(),
      };
      this.affiliateTracking.set(key, tracking);
    }
  }

  async getAffiliateStats(): Promise<AffiliateTracking[]> {
    return Array.from(this.affiliateTracking.values());
  }
}

export const storage = new MemStorage();
