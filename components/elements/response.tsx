"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { CodeBlock, CodeBlockCopyButton } from "./code-block";
import { Image } from "./image";
import {
  InlineCitation,
  InlineCitationCard,
  InlineCitationCardBody,
  InlineCitationCardTrigger,
  InlineCitationSource,
} from "./inline-citation";

const languageRegex = /language-(\w+)/;
const newlineRegex = /\n$/;
const citationRegex = /^\[\d+\]$/;

export const Response = ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "prose dark:prose-invert max-w-none prose-pre:p-0 prose-p:leading-relaxed",
        className
      )}
    >
      <ReactMarkdown
        components={{
          code({
            node,
            inline,
            className: codeClassName,
            children: codeChildren,
            ...props
          }: any) {
            const match = languageRegex.exec(codeClassName || "");
            return !inline && match ? (
              <CodeBlock
                code={String(codeChildren).replace(newlineRegex, "")}
                key={Math.random()}
                language={match?.[1] || ""}
                {...props}
              >
                <CodeBlockCopyButton />
              </CodeBlock>
            ) : (
              <code className={codeClassName} {...props}>
                {codeChildren}
              </code>
            );
          },
          img({ node, className: imgClassName, alt, ...props }: any) {
            return <Image alt={alt} className={imgClassName} {...props} />;
          },
          a({
            node,
            className: linkClassName,
            href,
            children: linkChildren,
            ...props
          }: any) {
            const childText = String(linkChildren);
            const isCitation = citationRegex.test(childText);

            if (isCitation && href) {
              return (
                <InlineCitation key={Math.random()}>
                  <InlineCitationCard>
                    <InlineCitationCardTrigger sources={[href]} />
                    <InlineCitationCardBody>
                      <div className="p-4">
                        <InlineCitationSource url={href} />
                      </div>
                    </InlineCitationCardBody>
                  </InlineCitationCard>
                </InlineCitation>
              );
            }

            return (
              <a
                className={cn(
                  "text-primary underline underline-offset-4",
                  linkClassName
                )}
                href={href}
                {...props}
              >
                {linkChildren}
              </a>
            );
          },
        }}
        remarkPlugins={[remarkGfm]}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
};
Response.displayName = "Response";
