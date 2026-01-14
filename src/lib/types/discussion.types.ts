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
  depth: number
  replyCount: number
  replies: ReplyData[]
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
export interface RawComment {
  id: string
  content: string
  createdAt: Date
  parentId: string | null
  user: {
    id: string
    name: string | null
    image: string | null
  }
  _count: {
    likes: number
    replies: number
  }
  likes: { id: string }[] | false
}
