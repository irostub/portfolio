import { useEffect, useRef, useState } from "react";
import { profile } from "../content";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    let ok = true;
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // 클립보드 권한이 없으면 임시 입력창으로 복사를 시도한다
      const ta = document.createElement("textarea");
      ta.value = profile.email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      } finally {
        ta.remove();
      }
    }
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <>
      <button
        type="button"
        className={`copy-btn${copied ? " done" : ""}`}
        onClick={copy}
        aria-label="이메일 주소 복사"
      >
        {copied ? "복사됨" : "복사"}
      </button>
      <span className="sr-only" role="status">
        {copied ? "이메일 주소를 복사했습니다" : ""}
      </span>
    </>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-h">
      <div className="container">
        <SectionHead section="contact" />
        <Reveal className="bizcard">
          <div className="bc-top">
            <div>
              <p className="bc-name">{profile.name}</p>
              <p className="bc-role">{profile.role}</p>
            </div>
            <p className="bc-handle">@{profile.handle}</p>
          </div>
          <dl className="bc-rows">
            {profile.email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  <CopyEmail />
                </dd>
              </div>
            )}
            <div>
              <dt>GitHub</dt>
              <dd>
                <a href={profile.github.href} target="_blank" rel="noopener noreferrer">
                  {profile.github.label}
                </a>
              </dd>
            </div>
            <div>
              <dt>Blog</dt>
              <dd>
                <a href={profile.blog.href} target="_blank" rel="noopener noreferrer">
                  {profile.blog.label}
                </a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </Reveal>
        <footer className="footer">
          <p>© {new Date().getFullYear()} {profile.handle}</p>
        </footer>
      </div>
    </section>
  );
}
