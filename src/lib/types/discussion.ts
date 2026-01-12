export interface DiscussionSummary {
  id: string
  content: string
  createdAt: Date
  likeCount: number
  replyCount: number
  author: {
    id: string
    name: string | null
    imageUrl: string | null
  }
}
export interface ReplyData extends Omit<DiscussionSummary, "replyCount"> {
  isLikedByCurrentUser: boolean
}

export interface DiscussionDetail extends DiscussionSummary, ReplyData {
  replies: ReplyData[]
}

export interface DiscussionTopicWithAuthor {
  id: string
  content: string
  createdAt: Date
  likeCount: number
  replyCount: number
  author: {
    id: string
    name: string | null
    imageUrl: string | null
  }
}
