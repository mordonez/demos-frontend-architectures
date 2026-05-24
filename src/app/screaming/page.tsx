"use client";

import DemoNav from "@/components/DemoNav";

// ── Posts domain ─────────────────────────────────────────────────
import { POSTS } from "./features/posts/postsService";
import { usePostsData } from "./features/posts/usePostsData";
import { PostList } from "./features/posts/PostList";
import { PostDetail } from "./features/posts/PostDetail";

// ── Authors domain ───────────────────────────────────────────────
import { AUTHORS } from "./features/authors/authorsService";

// ── Comments domain ──────────────────────────────────────────────
import { useComments } from "./features/comments/useComments";

// ── Tags domain ──────────────────────────────────────────────────
import { useTagFilter } from "./features/tags/useTagFilter";
import { TagCloud } from "./features/tags/TagCloud";
import { DOMAIN_COLORS } from "./features/shared/domainColors";

// ═══════════════════════════════════════════════════════════════
//  FOLDER TREE VISUALISER (right panel)
// ═══════════════════════════════════════════════════════════════

function FolderTree() {
  const screamingTree = [
    {
      domain: "posts",
      files: [
        "PostList.tsx",
        "PostCard.tsx",
        "PostDetail.tsx",
        "usePostsData.ts",
        "postsService.ts",
        "types.ts",
      ],
    },
    {
      domain: "authors",
      files: [
        "AuthorProfile.tsx",
        "authorsService.ts",
        "types.ts",
      ],
    },
    {
      domain: "comments",
      files: [
        "CommentThread.tsx",
        "CommentForm.tsx",
        "useComments.ts",
        "commentsService.ts",
        "types.ts",
      ],
    },
    {
      domain: "tags",
      files: ["TagCloud.tsx", "useTagFilter.ts", "types.ts"],
    },
  ];

  const traditionalTree = [
    {
      folder: "components",
      files: [
        "PostCard.tsx",
        "AuthorProfile.tsx",
        "CommentThread.tsx",
        "TagCloud.tsx",
      ],
    },
    {
      folder: "hooks",
      files: [
        "usePostsData.ts",
        "useComments.ts",
        "useTagFilter.ts",
      ],
    },
    {
      folder: "services",
      files: [
        "postsService.ts",
        "authorsService.ts",
        "commentsService.ts",
      ],
    },
    {
      folder: "types",
      files: ["posts.ts", "authors.ts", "comments.ts", "tags.ts"],
    },
  ];

  return (
    <div>
      {/* Screaming structure */}
      <div
        style={{
          background: "#0d0d16",
          border: "1px solid #252535",
          borderRadius: 10,
          padding: "16px",
          marginBottom: 16,
          fontFamily: "monospace",
          fontSize: 12,
        }}
      >
        <div
          style={{
            color: "#22c55e",
            fontWeight: 700,
            fontSize: 11,
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Screaming Architecture
        </div>
        <div style={{ color: "#94a3b8", marginBottom: 6 }}>
          <span style={{ color: "#64748b" }}>src/</span>
          <span style={{ color: "#e2e8f0" }}>features/</span>
        </div>
        {screamingTree.map(({ domain, files }) => {
          const dc = DOMAIN_COLORS[domain] ?? {
            accent: "#94a3b8",
            label: domain,
          };
          return (
            <div key={domain} style={{ marginBottom: 8, paddingLeft: 12 }}>
              <div
                style={{
                  color: dc.accent,
                  fontWeight: 700,
                  marginBottom: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <span>📁</span>
                <span>{domain}/</span>
                <span
                  style={{
                    background: dc.accent + "22",
                    color: dc.accent,
                    border: `1px solid ${dc.accent}44`,
                    borderRadius: 3,
                    padding: "0px 5px",
                    fontSize: 9,
                    fontWeight: 600,
                    textTransform: "uppercase",
                  }}
                >
                  domain
                </span>
              </div>
              {files.map((f) => {
                const isComponent = f.endsWith(".tsx");
                const isHook = f.startsWith("use");
                const isService = f.endsWith("Service.ts");
                const isType = f === "types.ts";
                const fileColor = isComponent
                  ? "#7dd3fc"
                  : isHook
                  ? "#c084fc"
                  : isService
                  ? "#fb923c"
                  : isType
                  ? "#4ade80"
                  : "#94a3b8";
                return (
                  <div
                    key={f}
                    style={{
                      paddingLeft: 16,
                      color: fileColor,
                      marginBottom: 1,
                    }}
                  >
                    └ {f}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Traditional structure */}
      <div
        style={{
          background: "#0d0d16",
          border: "1px solid #3b1f2b",
          borderRadius: 10,
          padding: "16px",
          marginBottom: 16,
          fontFamily: "monospace",
          fontSize: 12,
          opacity: 0.8,
        }}
      >
        <div
          style={{
            color: "#f87171",
            fontWeight: 700,
            fontSize: 11,
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span>✗</span> Anti-pattern (Technical)
        </div>
        <div style={{ color: "#94a3b8", marginBottom: 6 }}>
          <span style={{ color: "#64748b" }}>src/</span>
        </div>
        {traditionalTree.map(({ folder, files }) => (
          <div key={folder} style={{ marginBottom: 8, paddingLeft: 12 }}>
            <div
              style={{ color: "#64748b", fontWeight: 600, marginBottom: 3 }}
            >
              📁 {folder}/
            </div>
            {files.map((f) => (
              <div
                key={f}
                style={{
                  paddingLeft: 16,
                  color: "#475569",
                  marginBottom: 1,
                }}
              >
                └ {f}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          background: "#13131f",
          border: "1px solid #252535",
          borderRadius: 8,
          padding: "12px",
        }}
      >
        <div
          style={{
            color: "#64748b",
            fontSize: 10,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: 8,
          }}
        >
          File type legend
        </div>
        {[
          { color: "#7dd3fc", label: "UI Component (.tsx)" },
          { color: "#c084fc", label: "Custom Hook (use*.ts)" },
          { color: "#fb923c", label: "Service / API" },
          { color: "#4ade80", label: "Types" },
        ].map(({ color, label }) => (
          <div
            key={label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 4,
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: color,
                flexShrink: 0,
              }}
            />
            <span style={{ color: "#94a3b8", fontSize: 11 }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  PAGE
// ═══════════════════════════════════════════════════════════════

export default function ScreamingArchitecturePage() {
  const { activeTag, selectTag, filterPosts } = useTagFilter();
  const { selectedPostId, selectPost, isSelectedVisible } = usePostsData();
  const { addComment, getCommentsForPost } = useComments();

  const filteredPosts = filterPosts(POSTS);
  const visible = isSelectedVisible(activeTag);
  const selectedPost =
    filteredPosts.find((p) => p.id === selectedPostId) ??
    filteredPosts[0] ??
    POSTS[0];
  const selectedAuthor = AUTHORS.find((a) => a.id === selectedPost.authorId);
  const postComments = getCommentsForPost(selectedPost.id);

  function handleAddComment(name: string, content: string) {
    addComment(selectedPost.id, name, content);
  }

  return (
    <div style={{ background: "#0d0d16", minHeight: "100vh" }}>
      <DemoNav
        title="Screaming Architecture"
        subtitle="Domain-First Folder Structure — Blog Platform"
      />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px" }}>
        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 380px",
            gap: 24,
            marginBottom: 32,
          }}
        >
          {/* LEFT — Blog Platform UI */}
          <div>
            <div
              style={{
                background: "#13131f",
                border: "1px solid #252535",
                borderRadius: 12,
                padding: "20px",
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 14,
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                <div>
                  <div
                    style={{
                      color: "#e2e8f0",
                      fontWeight: 800,
                      fontSize: 18,
                    }}
                  >
                    Blog Platform
                  </div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>
                    {filteredPosts.length} post
                    {filteredPosts.length !== 1 ? "s" : ""}
                    {activeTag ? ` tagged "${activeTag}"` : ""}
                  </div>
                </div>
                <TagCloud activeTag={activeTag} onSelect={selectTag} />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: visible ? "1fr 1fr" : "1fr",
                gap: 16,
                alignItems: "start",
              }}
            >
              {/* Post list */}
              <PostList
                posts={filteredPosts}
                authors={AUTHORS}
                selectedPostId={selectedPostId}
                activeTag={activeTag}
                onSelect={selectPost}
              />

              {/* Post detail */}
              {visible && (
                <div
                  style={{
                    background: "#13131f",
                    border: "1px solid #ef444444",
                    borderRadius: 12,
                    padding: "20px",
                    position: "sticky",
                    top: 80,
                    maxHeight: "calc(100vh - 120px)",
                    overflowY: "auto",
                  }}
                >
                  <PostDetail
                    post={selectedPost}
                    author={selectedAuthor}
                    comments={postComments}
                    onAddComment={handleAddComment}
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT — Folder tree */}
          <div style={{ position: "sticky", top: 80, height: "fit-content" }}>
            <div
              style={{
                color: "#e2e8f0",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
              }}
            >
              Folder Structure Comparison
            </div>
            <FolderTree />
          </div>
        </div>

        {/* Bottom explanation */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginBottom: 24,
          }}
        >
          {[
            {
              icon: "🧪",
              title: "Testability",
              color: "#22c55e",
              body: "Each domain folder is independently testable. The posts/ domain has its own service, hooks, and types — you can test the entire posts domain in isolation without touching authors, comments, or tags. Test files live next to the code they test.",
            },
            {
              icon: "👥",
              title: "Team Ownership",
              color: "#3b82f6",
              body: "Assign teams to domains, not layers. The 'posts team' owns features/posts/ end to end — UI, logic, API calls, types. No hand-offs between a 'hooks team' and a 'components team'. Cross-cutting concerns become visible when changes touch multiple domains.",
            },
            {
              icon: "🔍",
              title: "Navigability",
              color: "#ef4444",
              body: "New engineers understand the system before opening a single file. \"Where does the comment form live?\" → features/comments/CommentForm.tsx. No mental overhead mapping technical layers to business concepts. The architecture is self-documenting.",
            },
          ].map(({ icon, title, color, body }) => (
            <div
              key={title}
              style={{
                background: "#13131f",
                border: `1px solid ${color}33`,
                borderRadius: 10,
                padding: "18px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 20 }}>{icon}</span>
                <span style={{ color, fontWeight: 700, fontSize: 14 }}>
                  {title}
                </span>
              </div>
              <p
                style={{
                  color: "#94a3b8",
                  fontSize: 13,
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>

        {/* Principle callout */}
        <div
          style={{
            background: "#1a0f0f",
            border: "1px solid #ef444444",
            borderRadius: 12,
            padding: "20px 24px",
            display: "flex",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 28, flexShrink: 0 }}>📣</span>
          <div>
            <div
              style={{
                color: "#ef4444",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 6,
              }}
            >
              The Principle (Robert C. Martin, &quot;Clean Architecture&quot;)
            </div>
            <p
              style={{
                color: "#cbd5e1",
                fontSize: 13,
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              &quot;The top-level folder structure of your source code should scream the
              purpose of the system. A new engineer should be able to look at the
              top-level directory and immediately understand what the application
              does — not what framework it uses, not how it is structured
              technically, but what business problem it solves. If it looks like a
              &apos;React App&apos;, you&apos;ve failed. It should look like a &apos;Blog Platform&apos;, a
              &apos;Billing System&apos;, or an &apos;Inventory Manager&apos;.&quot;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
