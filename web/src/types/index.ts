import type { Database } from './database';

export type {
  Database,
  Tables,
  TablesInsert,
  TablesUpdate,
  Enums,
} from './database';

// Helper types
export type Organization = Database['public']['Tables']['organizations']['Row'];
export type User = Database['public']['Tables']['users']['Row'];
export type Campaign = Database['public']['Tables']['campaigns']['Row'];
export type AdSet = Database['public']['Tables']['ad_sets']['Row'];
export type Ad = Database['public']['Tables']['ads']['Row'];
export type AdMetric = Database['public']['Tables']['ad_metrics']['Row'];
export type Conversation = Database['public']['Tables']['conversations']['Row'];
export type Message = Database['public']['Tables']['messages']['Row'];
export type WaAgent = Database['public']['Tables']['wa_agents']['Row'];
export type WaTemplate = Database['public']['Tables']['wa_templates']['Row'];
export type Product = Database['public']['Tables']['products']['Row'];
export type ProductSource = Database['public']['Tables']['product_sources']['Row'];
export type Order = Database['public']['Tables']['orders']['Row'];
export type Language = Database['public']['Tables']['languages']['Row'];
export type ExcludedRegion = Database['public']['Tables']['excluded_regions']['Row'];
