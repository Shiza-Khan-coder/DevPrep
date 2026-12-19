import "./globals.css";

export const metadata = {
  title: "DevPrep — Developer Interview Preparation",
  description:
    "A developer interview preparation platform with topic-based practice, quizzes, flashcards, and progress tracking.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}