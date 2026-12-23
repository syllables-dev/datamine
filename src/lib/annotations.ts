const annotate =
  (level: "error" | "notice" | "warning") =>
  (title: string, message: string) => {
    console.log(`::${level} title=${title}::${message}`);
  };

export const fail = annotate("error");
export const notice = annotate("notice");
export const warn = annotate("warning");
