export interface Contract {
  id: string
  title: string
  status: 'draft' | 'review' | 'approved' | 'rejected'
  uploadDate: string
  size: string
  type: string
  extractedData?: Record<string, any>
}

export interface ExtractionParameter {
  id: string
  name: string
  type: string
  category: string
  required: boolean
}

export interface ApprovalQueue {
  id: string
  contractId: string
  contractTitle: string
  reviewer: string
  status: 'pending' | 'approved' | 'rejected'
  submittedDate: string
  dueDate: string
}

export interface User {
  id: string
  name: string
  role: 'admin' | 'operation_user' | 'operation_head'
  email: string
  avatar?: string
}
