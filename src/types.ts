export interface User {
  _id: string
  name: string
  email: string
  // In future we'll add more fields as per the project need
}

export type Card = {
  heading: string
  summary: string
}
