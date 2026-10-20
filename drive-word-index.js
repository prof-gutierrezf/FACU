(function () {
  const files = [["1ax2Tk4HRRT8DcYO7eLGYDLTRyPz05Oh6","Documento de 😀","application/vnd.openxmlformats-officedocument.wordprocessingml.document"]];
  const content = window.siteContent;
  if (!content || !Array.isArray(content.books)) return;

  const palette = ["violet", "orange", "blue", "green"];
  const existingIds = new Set(content.books.map((book) => String(book.url || "").match(/\/d\/([^/]+)/)?.[1]).filter(Boolean));

  function cleanTitle(name) {
    return String(name || "").replace(/\.(pdf|epub|doc|docx)$/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function categoryForTitle(title) {
    const value = String(title || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (/matem|algebra|geometr|calculo|estadistic|probabil/.test(value)) return "Matematica";
    if (/ciber|seguridad|hacking|kali|linux|redes|program|software|devops|informat|comput|inteligencia artificial|\bia\b|iso.?270|itil|togaf/.test(value)) return "Ciencia y tecnologia";
    if (/fisica|quimica|biolog|energia|nuclear|astronom|medicina|salud|ambiente|ciencia/.test(value)) return "Ciencias";
    if (/educa|didact|pedagog|estudio|docente|aprendiz|ensenanza|escuela|universidad|manual|guia|clase/.test(value)) return "Educacion";
    if (/historia|sociolog|filosof|politic|derecho|sociedad|econom|psicolog|antropolog/.test(value)) return "Ciencias sociales";
    if (/novela|cuento|poesia|literat|frankenstein|shakespeare|borges|ficcion/.test(value)) return "Narrativa";
    return "Recursos generales";
  }

  files.forEach(([id, fileName, mimeType]) => {
    if (!id || existingIds.has(id)) return;
    const title = cleanTitle(fileName);
    content.books.push({
      title,
      author: "Material de consulta",
      category: categoryForTitle(title),
      description: "Documento de consulta disponible en Google Drive.",
      excerpt: "Recurso Word indexado desde la biblioteca de Google Drive.",
      color: palette[content.books.length % palette.length],
      url: `https://drive.google.com/file/d/${id}/view`,
      thumbnail: `https://drive.google.com/thumbnail?id=${id}&sz=w500`,
      format: "WORD"
    });
    existingIds.add(id);
  });

  window.driveWordIndexMeta = {
    indexedFiles: files.length,
    sourceFolderIds: ["0B88l-CXk10WXSjZuUTFOeUxldmc", "1nF3Ih-8d1DmkfaAPlOLluMVPHkvAHdJs"],
    generatedAt: "2026-07-27"
  };
})();

