const StepContent = ({ blocks }) => {
  if (!blocks || !blocks.length) return null;

  return (
    <div className="content-blocks">
      {blocks.map((block, index) => {
        if (!block) return null;

        if (block.type === "text") {
          return (
            <div className="card" key={index}>
              <p>{block.text}</p>
              {block.bullets && block.bullets.length > 0 && (
                <ul className="sub-bullets">
                  {block.bullets.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        if (block.type === "parts") {
          const isSingleCol =
            Boolean(block.singleCol) || block.items.length <= 3;
          const rows = Math.ceil(block.items.length / 2);
          const partsOffset = block.startNum ? block.startNum - 1 : 0;

          return (
            <div className="card" key={index}>
              <p>{block.intro}</p>
              <div
                className={isSingleCol ? "parts-grid single-col" : "parts-grid"}
                style={
                  isSingleCol
                    ? undefined
                    : { gridTemplateRows: `repeat(${rows}, auto)` }
                }
              >
                {block.items.map((item, i) => (
                  <div className="parts-grid-item" key={i}>
                    <span className="parts-grid-num">
                      {partsOffset + i + 1}.
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === "bullets") {
          return (
            <div className="card" key={index}>
              {block.intro && (
                <p style={{ marginBottom: "8px" }}>{block.intro}</p>
              )}
              <ul className="sub-bullets" style={{ marginTop: 0 }}>
                {block.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }

        if (block.type === "actions") {
          const offset = block.startNum ? block.startNum - 1 : 0;

          return (
            <div className="card" key={index}>
              {block.intro && (
                <p style={{ marginBottom: "10px" }}>{block.intro}</p>
              )}
              <ul className="action-list">
                {block.items.map((item, idx) => (
                  <li className="action-item" key={idx}>
                    <span className="action-num">{offset + idx + 1}</span>
                    <div className="action-body">
                      {item.text}
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="sub-bullets">
                          {item.bullets.map((subItem, subIdx) => (
                            <li key={subIdx}>{subItem}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (block.type === "callout") {
          return (
            <div className={`callout ${block.kind}`} key={index}>
              <div className="callout-title">{block.title}</div>
              {block.text && <div>{block.text}</div>}
              {block.bullets && block.bullets.length > 0 && (
                <ul>
                  {block.bullets.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};

export default StepContent;
