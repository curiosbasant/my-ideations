export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  public: {
    Tables: {
      __address: {
        Row: {
          created_at: string
          geom: unknown
          id: number
          latitude: number | null
          longitude: number | null
          place_id: string | null
          secondary_text: string | null
          text: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          geom?: never
          id?: never
          latitude?: number | null
          longitude?: number | null
          place_id?: string | null
          secondary_text?: string | null
          text: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          geom?: never
          id?: never
          latitude?: number | null
          longitude?: number | null
          place_id?: string | null
          secondary_text?: string | null
          text?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      __department: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __designation: {
        Row: {
          department_id: number
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          department_id: number
          id?: never
          name: string
        }
        Update: {
          department_id?: number
          id?: never
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: '__designation_department_id___department_id_fkey'
            columns: ['department_id']
            isOneToOne: false
            referencedRelation: '__department'
            referencedColumns: ['id']
          },
        ]
      }
      __feedback: {
        Row: {
          content: string | null
          created_at: string
          created_by: number
          id: number
          page: string | null
          rating: number | null
          title: string
          type: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          created_by?: number
          id?: never
          page?: string | null
          rating?: number | null
          title: string
          type?: number | null
          updated_at?: string | null
        }
        Update: {
          content?: string | null
          created_at?: string
          created_by?: number
          id?: never
          page?: string | null
          rating?: number | null
          title?: string
          type?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: '__feedback_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__feedback_type___feedback_lu_type_id_fkey'
            columns: ['type']
            isOneToOne: false
            referencedRelation: '__feedback_lu_type'
            referencedColumns: ['id']
          },
        ]
      }
      __feedback_lu_type: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __person: {
        Row: {
          address_id: number | null
          blood_group: string | null
          bpl: boolean | null
          category: number | null
          contact_no: string | null
          created_at: string
          dob: string | null
          first_name: string
          gender: number
          id: number
          last_name: string | null
          minority: boolean | null
          religion: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address_id?: number | null
          blood_group?: string | null
          bpl?: boolean | null
          category?: number | null
          contact_no?: string | null
          created_at?: string
          dob?: string | null
          first_name: string
          gender: number
          id?: never
          last_name?: string | null
          minority?: boolean | null
          religion?: number | null
          updated_at?: string | null
        }
        Update: {
          address_id?: number | null
          blood_group?: string | null
          bpl?: boolean | null
          category?: number | null
          contact_no?: string | null
          created_at?: string
          dob?: string | null
          first_name?: string
          gender?: number
          id?: never
          last_name?: string | null
          minority?: boolean | null
          religion?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: '__person_address_id___address_id_fkey'
            columns: ['address_id']
            isOneToOne: false
            referencedRelation: '__address'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_category___person_lu_category_id_fkey'
            columns: ['category']
            isOneToOne: false
            referencedRelation: '__person_lu_category'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_gender___person_lu_gender_id_fkey'
            columns: ['gender']
            isOneToOne: false
            referencedRelation: '__person_lu_gender'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_religion___person_lu_religion_id_fkey'
            columns: ['religion']
            isOneToOne: false
            referencedRelation: '__person_lu_religion'
            referencedColumns: ['id']
          },
        ]
      }
      __person_document: {
        Row: {
          created_at: string
          created_by: number
          note: string | null
          number: string | null
          path: string | null
          person_id: number
          type: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number
          note?: string | null
          number?: string | null
          path?: string | null
          person_id: number
          type: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: number
          note?: string | null
          number?: string | null
          path?: string | null
          person_id?: number
          type?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: '__person_document_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_document_person_id___person_id_fkey'
            columns: ['person_id']
            isOneToOne: false
            referencedRelation: '__person'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_document_type___person_lu_document_type_id_fkey'
            columns: ['type']
            isOneToOne: false
            referencedRelation: '__person_lu_document_type'
            referencedColumns: ['id']
          },
        ]
      }
      __person_lu_category: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __person_lu_document_type: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __person_lu_gender: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __person_lu_relation_type: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __person_lu_religion: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id: number
          name: string
        }
        Update: {
          id?: number
          name?: string
        }
        Relationships: []
      }
      __person_relation: {
        Row: {
          person_id: number
          relation: number
          relative_id: number
        }
        ComputedFields: never
        Insert: {
          person_id: number
          relation: number
          relative_id: number
        }
        Update: {
          person_id?: number
          relation?: number
          relative_id?: number
        }
        Relationships: [
          {
            foreignKeyName: '__person_relation_person_id___person_id_fkey'
            columns: ['person_id']
            isOneToOne: false
            referencedRelation: '__person'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_relation_relation___person_lu_relation_type_id_fkey'
            columns: ['relation']
            isOneToOne: false
            referencedRelation: '__person_lu_relation_type'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__person_relation_relative_id___person_id_fkey'
            columns: ['relative_id']
            isOneToOne: false
            referencedRelation: '__person'
            referencedColumns: ['id']
          },
        ]
      }
      __profile: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string | null
          email: string | null
          first_name: string | null
          id: number
          last_name: string | null
          person_id: number | null
          post_id: number | null
          updated_at: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_name?: string | null
          id?: never
          last_name?: string | null
          person_id?: number | null
          post_id?: number | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          first_name?: string | null
          id?: never
          last_name?: string | null
          person_id?: number | null
          post_id?: number | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: '__profile_person_id___person_id_fkey'
            columns: ['person_id']
            isOneToOne: false
            referencedRelation: '__person'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__profile_post_id___designation_id_fkey'
            columns: ['post_id']
            isOneToOne: false
            referencedRelation: '__designation'
            referencedColumns: ['id']
          },
        ]
      }
      __profile_has_addresses: {
        Row: {
          address_id: number
          profile_id: number
          type: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_id: number
          profile_id?: number
          type?: string | null
          updated_at?: string
        }
        Update: {
          address_id?: number
          profile_id?: number
          type?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: '__profile_has_addresses_address_id___address_id_fkey'
            columns: ['address_id']
            isOneToOne: false
            referencedRelation: '__address'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: '__profile_has_addresses_profile_id___profile_id_fkey'
            columns: ['profile_id']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      gdb__board: {
        Row: {
          active_player_index: number | null
          boxes: Json | null
          cols: number
          created_at: string
          created_by: number
          dashes: Json | null
          id: number
          players: number[]
          rows: number
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          active_player_index?: number | null
          boxes?: Json | null
          cols: number
          created_at?: string
          created_by?: number
          dashes?: Json | null
          id?: never
          players?: number[]
          rows: number
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          active_player_index?: number | null
          boxes?: Json | null
          cols?: number
          created_at?: string
          created_by?: number
          dashes?: Json | null
          id?: never
          players?: number[]
          rows?: number
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'gdb__board_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sb__group: {
        Row: {
          created_at: string
          created_by: number
          id: number
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number
          id?: never
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: number
          id?: never
          name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sb__group_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sb__group_member: {
        Row: {
          group_id: number
          joined_at: string
          user_id: number
        }
        ComputedFields: never
        Insert: {
          group_id: number
          joined_at?: string
          user_id?: number
        }
        Update: {
          group_id?: number
          joined_at?: string
          user_id?: number
        }
        Relationships: [
          {
            foreignKeyName: 'sb__group_member_group_id_sb__group_id_fkey'
            columns: ['group_id']
            isOneToOne: false
            referencedRelation: 'sb__group'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sb__group_member_user_id___profile_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sb__group_spend: {
        Row: {
          amount: number
          created_at: string
          created_by: number
          group_id: number
          id: number
          note: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by?: number
          group_id: number
          id?: never
          note?: string | null
          updated_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: number
          group_id?: number
          id?: never
          note?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sb__group_spend_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sb__group_spend_group_id_sb__group_id_fkey'
            columns: ['group_id']
            isOneToOne: false
            referencedRelation: 'sb__group'
            referencedColumns: ['id']
          },
        ]
      }
      sb__notification: {
        Row: {
          created_at: string
          created_by: number
          id: number
          read: boolean | null
          resource_id: number | null
          type: string
          updated_at: string | null
          user_id: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number
          id?: never
          read?: boolean | null
          resource_id?: number | null
          type: string
          updated_at?: string | null
          user_id?: number | null
        }
        Update: {
          created_at?: string
          created_by?: number
          id?: never
          read?: boolean | null
          resource_id?: number | null
          type?: string
          updated_at?: string | null
          user_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'sb__notification_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sb__notification_user_id___profile_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sd__class: {
        Row: {
          created_at: string
          id: number
          institute_id: number
          name: string
          numeral: number
          stream: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: never
          institute_id: number
          name: string
          numeral: number
          stream?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          id?: never
          institute_id?: number
          name?: string
          numeral?: number
          stream?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__class_institute_id_sd__institute_id_fkey'
            columns: ['institute_id']
            isOneToOne: false
            referencedRelation: 'sd__institute'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_stream_sd__lu_stream_id_fkey'
            columns: ['stream']
            isOneToOne: false
            referencedRelation: 'sd__lu_stream'
            referencedColumns: ['id']
          },
        ]
      }
      sd__class_section: {
        Row: {
          class_id: number
          created_at: string
          id: number
          name: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          class_id: number
          created_at?: string
          id?: never
          name: string
          updated_at?: string | null
        }
        Update: {
          class_id?: number
          created_at?: string
          id?: never
          name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__class_section_class_id_sd__class_id_fkey'
            columns: ['class_id']
            isOneToOne: false
            referencedRelation: 'sd__class'
            referencedColumns: ['id']
          },
        ]
      }
      sd__class_student: {
        Row: {
          class_id: number
          created_at: string
          id: number
          institute_id: number
          roll_no: number | null
          section_id: number
          session_id: number
          student_id: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          class_id: number
          created_at?: string
          id?: never
          institute_id: number
          roll_no?: number | null
          section_id: number
          session_id: number
          student_id: number
          updated_at?: string | null
        }
        Update: {
          class_id?: number
          created_at?: string
          id?: never
          institute_id?: number
          roll_no?: number | null
          section_id?: number
          session_id?: number
          student_id?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__class_student_class_id_sd__class_id_fkey'
            columns: ['class_id']
            isOneToOne: false
            referencedRelation: 'sd__class'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_institute_id_sd__institute_id_fkey'
            columns: ['institute_id']
            isOneToOne: false
            referencedRelation: 'sd__institute'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_section_id_sd__class_section_id_fkey'
            columns: ['section_id']
            isOneToOne: false
            referencedRelation: 'sd__class_section'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_session_id_sd__lu_session_id_fkey'
            columns: ['session_id']
            isOneToOne: false
            referencedRelation: 'sd__lu_session'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_student_id_sd__student_id_fkey'
            columns: ['student_id']
            isOneToOne: false
            referencedRelation: 'sd__student'
            referencedColumns: ['id']
          },
        ]
      }
      sd__class_student_mark: {
        Row: {
          class_student_id: number
          created_at: string
          created_by: number
          exam: number
          id: number
          mark: number | null
          subject: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          class_student_id: number
          created_at?: string
          created_by?: number
          exam: number
          id?: never
          mark?: number | null
          subject: number
          updated_at?: string | null
        }
        Update: {
          class_student_id?: number
          created_at?: string
          created_by?: number
          exam?: number
          id?: never
          mark?: number | null
          subject?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__class_student_mark_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_mark_exam_sd__lu_exam_id_fkey'
            columns: ['exam']
            isOneToOne: false
            referencedRelation: 'sd__lu_exam'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_mark_pyNj14W1Q3AY_fkey'
            columns: ['class_student_id']
            isOneToOne: false
            referencedRelation: 'sd__class_student'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__class_student_mark_subject_sd__lu_subject_id_fkey'
            columns: ['subject']
            isOneToOne: false
            referencedRelation: 'sd__lu_subject'
            referencedColumns: ['id']
          },
        ]
      }
      sd__institute: {
        Row: {
          address_id: number | null
          created_at: string
          created_by: number
          id: number
          name: string
          nic_code: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          address_id?: number | null
          created_at?: string
          created_by?: number
          id?: never
          name: string
          nic_code?: string | null
          updated_at?: string | null
        }
        Update: {
          address_id?: number | null
          created_at?: string
          created_by?: number
          id?: never
          name?: string
          nic_code?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__institute_address_id___address_id_fkey'
            columns: ['address_id']
            isOneToOne: false
            referencedRelation: '__address'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__institute_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sd__lu_exam: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          name: string
        }
        Update: {
          id?: never
          name?: string
        }
        Relationships: []
      }
      sd__lu_session: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          name: string
        }
        Update: {
          id?: never
          name?: string
        }
        Relationships: []
      }
      sd__lu_stream: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          name: string
        }
        Update: {
          id?: never
          name?: string
        }
        Relationships: []
      }
      sd__lu_student_status: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          name: string
        }
        Update: {
          id?: never
          name?: string
        }
        Relationships: []
      }
      sd__lu_subject: {
        Row: {
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          name: string
        }
        Update: {
          id?: never
          name?: string
        }
        Relationships: []
      }
      sd__student: {
        Row: {
          admission_date: string | null
          admission_no: string | null
          created_at: string
          created_by: number
          distance_km: number | null
          id: number
          institute_id: number
          person_id: number
          status: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          admission_date?: string | null
          admission_no?: string | null
          created_at?: string
          created_by?: number
          distance_km?: number | null
          id?: never
          institute_id: number
          person_id: number
          status?: number | null
          updated_at?: string | null
        }
        Update: {
          admission_date?: string | null
          admission_no?: string | null
          created_at?: string
          created_by?: number
          distance_km?: number | null
          id?: never
          institute_id?: number
          person_id?: number
          status?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__student_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__student_institute_id_sd__institute_id_fkey'
            columns: ['institute_id']
            isOneToOne: false
            referencedRelation: 'sd__institute'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__student_person_id___person_id_fkey'
            columns: ['person_id']
            isOneToOne: false
            referencedRelation: '__person'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__student_status_sd__lu_student_status_id_fkey'
            columns: ['status']
            isOneToOne: false
            referencedRelation: 'sd__lu_student_status'
            referencedColumns: ['id']
          },
        ]
      }
      sd__teacher: {
        Row: {
          created_at: string
          created_by: number
          employee_id: string | null
          id: number
          institute_id: number
          joining_date: string | null
          person_id: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number
          employee_id?: string | null
          id?: never
          institute_id: number
          joining_date?: string | null
          person_id: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: number
          employee_id?: string | null
          id?: never
          institute_id?: number
          joining_date?: string | null
          person_id?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sd__teacher_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__teacher_institute_id_sd__institute_id_fkey'
            columns: ['institute_id']
            isOneToOne: false
            referencedRelation: 'sd__institute'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__teacher_person_id___person_id_fkey'
            columns: ['person_id']
            isOneToOne: false
            referencedRelation: '__person'
            referencedColumns: ['id']
          },
        ]
      }
      sd__teacher_subject: {
        Row: {
          class_section_id: number
          created_at: string
          deleted_at: string | null
          session_id: number
          subject_id: number
          teacher_id: number
        }
        ComputedFields: never
        Insert: {
          class_section_id: number
          created_at?: string
          deleted_at?: string | null
          session_id: number
          subject_id: number
          teacher_id: number
        }
        Update: {
          class_section_id?: number
          created_at?: string
          deleted_at?: string | null
          session_id?: number
          subject_id?: number
          teacher_id?: number
        }
        Relationships: [
          {
            foreignKeyName: 'sd__teacher_subject_class_section_id_sd__class_section_id_fkey'
            columns: ['class_section_id']
            isOneToOne: false
            referencedRelation: 'sd__class_section'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__teacher_subject_session_id_sd__lu_session_id_fkey'
            columns: ['session_id']
            isOneToOne: false
            referencedRelation: 'sd__lu_session'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__teacher_subject_subject_id_sd__lu_subject_id_fkey'
            columns: ['subject_id']
            isOneToOne: false
            referencedRelation: 'sd__lu_subject'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sd__teacher_subject_teacher_id_sd__teacher_id_fkey'
            columns: ['teacher_id']
            isOneToOne: false
            referencedRelation: 'sd__teacher'
            referencedColumns: ['id']
          },
        ]
      }
      sf__formats: {
        Row: {
          created_at: string
          created_by: number
          description: string | null
          id: number
          name: string
          path: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number
          description?: string | null
          id?: never
          name: string
          path: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: number
          description?: string | null
          id?: never
          name?: string
          path?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sf__formats_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sf__room: {
        Row: {
          created_at: string
          created_by: number
          id: number
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number
          id?: never
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: number
          id?: never
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sf__room_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
        ]
      }
      sf__room_file: {
        Row: {
          created_at: string
          created_by: number | null
          id: number
          path: string
          room_id: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: number | null
          id?: never
          path: string
          room_id: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: number | null
          id?: never
          path?: string
          room_id?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'sf__room_file_created_by___profile_id_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: '__profile'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'sf__room_file_room_id_sf__room_id_fkey'
            columns: ['room_id']
            isOneToOne: false
            referencedRelation: 'sf__room'
            referencedColumns: ['id']
          },
        ]
      }
      sf__short_url: {
        Row: {
          code: string
          created_at: string
          id: number
          url: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          id?: never
          url: string
        }
        Update: {
          code?: string
          created_at?: string
          id?: never
          url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends (
    {
      schema: keyof DatabaseWithoutInternals
    }
  ) ?
    keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
      & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
  : never = never,
> =
  DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals } ?
    (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
      & DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends (
      {
        Row: infer R
      }
    ) ?
      R
    : never
  : DefaultSchemaTableNameOrOptions extends (
    keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
  ) ?
    (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends (
      {
        Row: infer R
      }
    ) ?
      R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends (
    {
      schema: keyof DatabaseWithoutInternals
    }
  ) ?
    keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
  : never = never,
> =
  DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals } ?
    DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends (
      {
        Insert: infer I
      }
    ) ?
      I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables'] ?
    DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends (
      {
        Insert: infer I
      }
    ) ?
      I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends (
    {
      schema: keyof DatabaseWithoutInternals
    }
  ) ?
    keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
  : never = never,
> =
  DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals } ?
    DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends (
      {
        Update: infer U
      }
    ) ?
      U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables'] ?
    DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends (
      {
        Update: infer U
      }
    ) ?
      U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema['Enums']
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends (
    {
      schema: keyof DatabaseWithoutInternals
    }
  ) ?
    keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
  : never = never,
> =
  DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals } ?
    DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums'] ?
    DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends (
    {
      schema: keyof DatabaseWithoutInternals
    }
  ) ?
    keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
  : never = never,
> =
  PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals } ?
    DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes'] ?
    DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
