(function () {
  const h = window.h;

  function projectCard(project, index, getAsset) {
    const imagePath = project.get("image");
    const asset = imagePath && getAsset(imagePath);
    const details = project.get("details");
    const title = project.get("title") || "Untitled project";
    return h("article", { className: "project", key: index },
      asset
        ? h("img", {
            src: asset.toString(),
            alt: project.get("alt") || "",
            onLoad: function (event) {
              const image = event.currentTarget;
              image.parentElement.classList.toggle("project-wide", image.naturalWidth > image.naturalHeight);
            },
          })
        : h("div", { className: "image-placeholder" }, "Choose an image"),
      h("div", { className: "project-text" },
        h("div", null,
          h("h3", null, title),
          h("dl", null, details && details.map(function (detail, i) {
            return h("div", { key: i },
              h("dt", { className: "sr-only" }, detail.get("label")),
              h("dd", null, detail.get("value"))
            );
          }).toArray())
        ),
        h("p", null, project.get("summary"))
      )
    );
  }

  function ProjectsPreview(props) {
    const projects = props.entry.getIn(["data", "projects"]);
    return h("main", { className: "site-preview" },
      h("header", { className: "preview-header" },
        h("span", { className: "site-name" }, "Lara Braun"),
        h("span", { className: "preview-label" }, "Selected works preview")
      ),
      h("section", { className: "works" },
        h("h1", null, "Selected works"),
        h("p", { className: "intro" }, "A few projects I've designed and built recently."),
        h("div", { className: "projects" },
          projects && projects.map(function (project, index) {
            return projectCard(project, index, props.getAsset);
          }).toArray()
        )
      )
    );
  }

  window.CMS.registerPreviewStyle("/admin/preview.css");
  window.CMS.registerPreviewTemplate("projects", ProjectsPreview);
})();
