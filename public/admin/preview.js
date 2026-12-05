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

  function ExhibitionsPreview(props) {
    const data = props.entry.get("data");
    const exhibitions = data.get("exhibitions");
    const today = new Date().toISOString().slice(0, 10);
    return h("main", { className: "preview-page" },
      h("h1", null, data.get("heading")),
      h("div", { className: "exhibition-list" },
        exhibitions && exhibitions.map(function (item, index) {
          return h("article", { key: index, className: item.get("end") < today ? "exhibition past" : "exhibition" },
            h("h2", null, item.get("title")),
            h("p", null, item.get("venue"), " · ", item.get("start"), " – ", item.get("end"))
          );
        }).toArray()
      )
    );
  }

  function StorePreview(props) {
    const data = props.entry.get("data");
    const price = new Intl.NumberFormat("sv-SE");
    function section(key, heading, intro) {
      const items = data.get(key);
      return h("section", { className: "store-section" },
        h("h2", null, heading),
        intro && h("p", { className: "store-intro" }, intro),
        h("div", { className: "store-grid" }, items && items.map(function (item, index) {
          const asset = item.get("image") && props.getAsset(item.get("image"));
          return h("article", { className: "store-item", key: index },
            asset ? h("img", { src: asset.toString(), alt: item.get("alt") || "" }) : h("div", { className: "image-placeholder" }, "Choose an image"),
            h("h3", null, item.get("title") || "Untitled product"),
            h("p", null, item.get("detail")),
            h("p", null, item.get("sold") ? "Sold · " : "", price.format(item.get("price") || 0), " kr")
          );
        }).toArray())
      );
    }
    return h("main", { className: "preview-page" },
      h("h1", null, data.get("heading")),
      section("lamps", data.get("lampsHeading")),
      section("originals", data.get("originalsHeading"), data.get("originalsIntro"))
    );
  }

  window.CMS.registerPreviewStyle("/admin/preview.css");
  window.CMS.registerPreviewTemplate("projects", ProjectsPreview);
  window.CMS.registerPreviewTemplate("exhibitions", ExhibitionsPreview);
  window.CMS.registerPreviewTemplate("shop", StorePreview);
})();
