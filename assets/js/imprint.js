// Legal notice: joins the parts of the contact details and links the address.
for (const field of document.querySelectorAll("[data-imprint]")) {
  field.querySelectorAll("[hidden]").forEach((filler) => filler.remove());
  const text = field.textContent;
  const scheme = { email: "mailto:", phone: "tel:" }[field.dataset.imprint];
  if (scheme) {
    const link = document.createElement("a");
    link.href = scheme + text.replaceAll(" ", "");
    link.textContent = text;
    field.replaceChildren(link);
  } else {
    field.textContent = text;
  }
}
