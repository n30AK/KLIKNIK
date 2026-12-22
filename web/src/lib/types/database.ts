// Supabase Database type definitions for KLIKNIK
// Generated manually to cover all public tables

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

type AnyRow = { [key: string]: any }

export interface Database {
  public: {
    Tables: {
      organizations: {
        Row: {
          id: string
          name: string
          slug: string
          owner_id: string
          currency?: string | null
          timezone?: string | null
          status?: string | null
          settings?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          owner_id: string
          currency?: string | null
          timezone?: string | null
          status?: string | null
          settings?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          owner_id?: string
          currency?: string | null
          timezone?: string | null
          status?: string | null
          settings?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      users: {
        Row: {
          id: string
          organization_id?: string | null
          email: string
          password_hash?: string
          full_name?: string | null
          role?: string | null
          language?: string | null
          phone?: string | null
          avatar_url?: string | null
          last_login?: string | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          email: string
          password_hash?: string
          full_name?: string | null
          role?: string | null
          language?: string | null
          phone?: string | null
          avatar_url?: string | null
          last_login?: string | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          email?: string
          password_hash?: string
          full_name?: string | null
          role?: string | null
          language?: string | null
          phone?: string | null
          avatar_url?: string | null
          last_login?: string | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          id: string
          organization_id?: string | null
          name: string
          description?: string | null
          category?: string | null
          sku?: string | null
          cost_price?: number | null
          selling_price?: number | null
          margin_percentage?: number | null
          stock_quantity?: number | null
          supplier_name?: string | null
          supplier_url?: string | null
          image_url?: string | null
          weight_grams?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          name: string
          description?: string | null
          category?: string | null
          sku?: string | null
          cost_price?: number | null
          selling_price?: number | null
          stock_quantity?: number | null
          supplier_name?: string | null
          supplier_url?: string | null
          image_url?: string | null
          weight_grams?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          name?: string
          description?: string | null
          category?: string | null
          sku?: string | null
          cost_price?: number | null
          selling_price?: number | null
          stock_quantity?: number | null
          supplier_name?: string | null
          supplier_url?: string | null
          image_url?: string | null
          weight_grams?: number | null
          is_active?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ad_accounts: {
        Row: {
          id: string
          organization_id?: string | null
          external_id: string
          name?: string | null
          currency?: string | null
          timezone?: string | null
          status?: string | null
          access_token?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          external_id: string
          name?: string | null
          currency?: string | null
          timezone?: string | null
          status?: string | null
          access_token?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          external_id?: string
          name?: string | null
          currency?: string | null
          timezone?: string | null
          status?: string | null
          access_token?: string | null
          refresh_token?: string | null
          token_expires_at?: string | null
          created_at?: string | null
        }
        Relationships: []
      }
      campaigns: {
        Row: {
          id: string
          ad_account_id?: string | null
          external_id?: string | null
          name: string
          objective?: string | null
          status?: string | null
          budget_daily?: number | null
          budget_lifetime?: number | null
          start_date?: string | null
          end_date?: string | null
          optimization_goal?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          ad_account_id?: string | null
          external_id?: string | null
          name: string
          objective?: string | null
          status?: string | null
          budget_daily?: number | null
          budget_lifetime?: number | null
          start_date?: string | null
          end_date?: string | null
          optimization_goal?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          ad_account_id?: string | null
          external_id?: string | null
          name?: string
          objective?: string | null
          status?: string | null
          budget_daily?: number | null
          budget_lifetime?: number | null
          start_date?: string | null
          end_date?: string | null
          optimization_goal?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ad_sets: {
        Row: {
          id: string
          campaign_id?: string | null
          external_id?: string | null
          name?: string | null
          status?: string | null
          budget_daily?: number | null
          targeting?: Json | null
          excluded_locations?: Json | null
          placements?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          campaign_id?: string | null
          external_id?: string | null
          name?: string | null
          status?: string | null
          budget_daily?: number | null
          targeting?: Json | null
          excluded_locations?: Json | null
          placements?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          campaign_id?: string | null
          external_id?: string | null
          name?: string | null
          status?: string | null
          budget_daily?: number | null
          targeting?: Json | null
          excluded_locations?: Json | null
          placements?: Json | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ads: {
        Row: {
          id: string
          ad_set_id?: string | null
          external_id?: string | null
          name?: string | null
          creative_type?: string | null
          ad_body?: string | null
          call_to_action?: string | null
          image_url?: string | null
          video_url?: string | null
          destination_type?: string | null
          destination_url?: string | null
          whatsapp_number?: string | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          ad_set_id?: string | null
          external_id?: string | null
          name?: string | null
          creative_type?: string | null
          ad_body?: string | null
          call_to_action?: string | null
          image_url?: string | null
          video_url?: string | null
          destination_type?: string | null
          destination_url?: string | null
          whatsapp_number?: string | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          ad_set_id?: string | null
          external_id?: string | null
          name?: string | null
          creative_type?: string | null
          ad_body?: string | null
          call_to_action?: string | null
          image_url?: string | null
          video_url?: string | null
          destination_type?: string | null
          destination_url?: string | null
          whatsapp_number?: string | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      ad_metrics: {
        Row: {
          id: string
          ad_id?: string | null
          date: string
          impressions?: number | null
          clicks?: number | null
          spend?: number | null
          ctr?: number | null
          cpc?: number | null
          unique_clicks?: number | null
          whatsapp_clicks?: number | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          ad_id?: string | null
          date: string
          impressions?: number | null
          clicks?: number | null
          spend?: number | null
          ctr?: number | null
          cpc?: number | null
          unique_clicks?: number | null
          whatsapp_clicks?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          ad_id?: string | null
          date?: string
          impressions?: number | null
          clicks?: number | null
          spend?: number | null
          ctr?: number | null
          cpc?: number | null
          unique_clicks?: number | null
          whatsapp_clicks?: number | null
          created_at?: string | null
        }
        Relationships: []
      }
      wa_agents: {
        Row: {
          id: string
          organization_id?: string | null
          wa_business_account_id?: string | null
          phone_number: string
          display_name?: string | null
          access_token?: string | null
          api_version?: string | null
          is_opted_in?: boolean | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          wa_business_account_id?: string | null
          phone_number: string
          display_name?: string | null
          access_token?: string | null
          api_version?: string | null
          is_opted_in?: boolean | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          wa_business_account_id?: string | null
          phone_number?: string
          display_name?: string | null
          access_token?: string | null
          api_version?: string | null
          is_opted_in?: boolean | null
          status?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      wa_templates: {
        Row: {
          id: string
          wa_agent_id?: string | null
          name: string
          language_code?: string | null
          category?: string | null
          body: string
          buttons?: Json | null
          status?: string | null
          approved_at?: string | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          wa_agent_id?: string | null
          name: string
          language_code?: string | null
          category?: string | null
          body: string
          buttons?: Json | null
          status?: string | null
          approved_at?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          wa_agent_id?: string | null
          name?: string
          language_code?: string | null
          category?: string | null
          body?: string
          buttons?: Json | null
          status?: string | null
          approved_at?: string | null
          created_at?: string | null
        }
        Relationships: []
      }
      conversations: {
        Row: {
          id: string
          wa_agent_id?: string | null
          customer_phone: string
          customer_name?: string | null
          ad_id?: string | null
          ad_click_source?: string | null
          inbound?: boolean | null
          status?: string | null
          assigned_to?: string | null
          last_message?: Json | null
          last_message_at?: string | null
          closed_at?: string | null
          order_id?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          wa_agent_id?: string | null
          customer_phone: string
          customer_name?: string | null
          ad_id?: string | null
          ad_click_source?: string | null
          inbound?: boolean | null
          status?: string | null
          assigned_to?: string | null
          last_message?: Json | null
          last_message_at?: string | null
          closed_at?: string | null
          order_id?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          wa_agent_id?: string | null
          customer_phone?: string
          customer_name?: string | null
          ad_id?: string | null
          ad_click_source?: string | null
          inbound?: boolean | null
          status?: string | null
          assigned_to?: string | null
          last_message?: Json | null
          last_message_at?: string | null
          closed_at?: string | null
          order_id?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      messages: {
        Row: {
          id: string
          conversation_id?: string | null
          sender_type?: string | null
          sender_phone?: string | null
          content?: string | null
          message_type?: string | null
          media_url?: string | null
          sent_at?: string | null
          status?: string | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          conversation_id?: string | null
          sender_type?: string | null
          sender_phone?: string | null
          content?: string | null
          message_type?: string | null
          media_url?: string | null
          sent_at?: string | null
          status?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          conversation_id?: string | null
          sender_type?: string | null
          sender_phone?: string | null
          content?: string | null
          message_type?: string | null
          media_url?: string | null
          sent_at?: string | null
          status?: string | null
          created_at?: string | null
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: string
          organization_id?: string | null
          conversation_id?: string | null
          customer_phone: string
          customer_name?: string | null
          product_id?: string | null
          product_name?: string | null
          quantity?: number | null
          unit_price?: number | null
          total_amount?: number | null
          payment_status?: string | null
          shipping_status?: string | null
          shipping_address?: string | null
          notes?: string | null
          closed_by?: string | null
          closed_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          conversation_id?: string | null
          customer_phone: string
          customer_name?: string | null
          product_id?: string | null
          product_name?: string | null
          quantity?: number | null
          unit_price?: number | null
          total_amount?: number | null
          payment_status?: string | null
          shipping_status?: string | null
          shipping_address?: string | null
          notes?: string | null
          closed_by?: string | null
          closed_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          conversation_id?: string | null
          customer_phone?: string
          customer_name?: string | null
          product_id?: string | null
          product_name?: string | null
          quantity?: number | null
          unit_price?: number | null
          total_amount?: number | null
          payment_status?: string | null
          shipping_status?: string | null
          shipping_address?: string | null
          notes?: string | null
          closed_by?: string | null
          closed_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      auto_reply_rules: {
        Row: {
          id: string
          organization_id?: string | null
          trigger_keywords?: Json | null
          reply_template_id?: string | null
          quick_reply_options?: Json | null
          is_active?: boolean | null
          priority?: number | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          trigger_keywords?: Json | null
          reply_template_id?: string | null
          quick_reply_options?: Json | null
          is_active?: boolean | null
          priority?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          trigger_keywords?: Json | null
          reply_template_id?: string | null
          quick_reply_options?: Json | null
          is_active?: boolean | null
          priority?: number | null
          created_at?: string | null
        }
        Relationships: []
      }
      excluded_regions: {
        Row: {
          id: string
          organization_id?: string | null
          country?: string | null
          province?: string | null
          reason?: string | null
          is_excluded?: boolean | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          country?: string | null
          province?: string | null
          reason?: string | null
          is_excluded?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          country?: string | null
          province?: string | null
          reason?: string | null
          is_excluded?: boolean | null
          created_at?: string | null
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          id: string
          organization_id?: string | null
          setting_key: string
          setting_value?: string | null
          setting_type?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          setting_key: string
          setting_value?: string | null
          setting_type?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          setting_key?: string
          setting_value?: string | null
          setting_type?: string | null
        }
        Relationships: []
      }
      dashboard_snapshots: {
        Row: {
          id: string
          organization_id?: string | null
          snapshot_date?: string | null
          total_spend?: number | null
          total_clicks?: number | null
          total_wa_conversations?: number | null
          total_orders?: number | null
          total_revenue?: number | null
          conversion_rate?: number | null
          chat_to_order_rate?: number | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          organization_id?: string | null
          snapshot_date?: string | null
          total_spend?: number | null
          total_clicks?: number | null
          total_wa_conversations?: number | null
          total_orders?: number | null
          total_revenue?: number | null
          conversion_rate?: number | null
          chat_to_order_rate?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          organization_id?: string | null
          snapshot_date?: string | null
          total_spend?: number | null
          total_clicks?: number | null
          total_wa_conversations?: number | null
          total_orders?: number | null
          total_revenue?: number | null
          conversion_rate?: number | null
          chat_to_order_rate?: number | null
          created_at?: string | null
        }
        Relationships: []
      }
      product_sources: {
        Row: {
          id: string
          product_id?: string | null
          source_name?: string | null
          source_url?: string | null
          price?: number | null
          last_checked?: string | null
          in_stock?: boolean | null
          created_at?: string | null
        }
        Insert: {
          id?: string
          product_id?: string | null
          source_name?: string | null
          source_url?: string | null
          price?: number | null
          last_checked?: string | null
          in_stock?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          product_id?: string | null
          source_name?: string | null
          source_url?: string | null
          price?: number | null
          last_checked?: string | null
          in_stock?: boolean | null
          created_at?: string | null
        }
        Relationships: []
      }
      languages: {
        Row: {
          code: string
          name: string
          is_active?: boolean | null
        }
        Insert: {
          code: string
          name: string
          is_active?: boolean | null
        }
        Update: {
          code?: string
          name?: string
          is_active?: boolean | null
        }
        Relationships: []
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}

export type Tables = Database['public']['Tables']
export type TablesInsert = { [T in keyof Tables]: Tables[T]['Insert'] }
export type TablesUpdate = { [T in keyof Tables]: Tables[T]['Update'] }
export type Enums = Database['public']['Enums']
