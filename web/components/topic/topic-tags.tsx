import Link from "@/components/common/link"

import { UserAvatar } from "@/components/common/avatar"
import type { Topic, UserSummary } from "@/lib/api/types"

export function TopicTags({
  topic,
  likeUsers,
}: {
  topic: Topic
  likeUsers?: UserSummary[] | null
}) {
  const tags = topic.tags || []

  return (
    <div className="mb-4 flex flex-col gap-2 px-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        {topic.category ? (
          <Link
            href={`/topics/category/${topic.category.id}`}
            className="me-2.5 inline-flex items-center justify-center rounded-[12.5px] border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground hover:bg-background hover:text-primary"
          >
            <bdi>{topic.category.name}</bdi>
          </Link>
        ) : null}
        {tags.map((tag) => (
          <Link
            key={tag.id}
            href={`/topics/tag/${tag.id}`}
            className="me-2.5 inline-flex items-center justify-center rounded-[12.5px] border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground hover:bg-background hover:text-primary"
          >
            <bdi>#{tag.name}</bdi>
          </Link>
        ))}
      </div>
      {likeUsers?.length ? (
        <div className="flex flex-wrap items-center lg:justify-end [&_.avatar-a]:-me-0.75">
          {likeUsers.map((user) => (
            <UserAvatar
              key={user.id}
              user={user}
              size={24}
              className="border-2 border-background"
            />
          ))}
          <span className="ms-2 text-sm text-foreground">
            {topic.likeCount}
          </span>
        </div>
      ) : null}
    </div>
  )
}
