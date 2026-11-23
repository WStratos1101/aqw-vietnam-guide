import materialGuides from "../../../content-sources/farm/material-guides.json";
import insigniaGuides from "../../content/farm/material-sources.generated.json";
import type { FarmTask } from "../../types/farm-v2";
import { useId, useState } from "react";
import type { MaterialNode } from "../../lib/material-requirements.mjs";
import type { FarmV2Item } from "../../types/farm-v2";
import data from "../../content/farm/catalog-v2.generated.json";
import { FarmRouteFacts } from "./FarmRouteFacts";
import { MaterialTree } from "../ultra/MaterialTree";
const items = data.items as unknown as FarmV2Item[];
export function FarmMaterials({
  tree,
  scope,
  onItemClick,
}: {
  tree: MaterialNode;
  scope: string;
  onItemClick: (id: string) => void;
}) {
  const [opened, setOpened] = useState("");
  const [routeIds, setRouteIds] = useState<Record<string, string>>({});
  const id = useId();
  return (
    <MaterialTree
      tree={tree}
      scope={scope}
      renderItem={(node, checkbox, image) => {
        const item = items.find(
          (i) => i.id === node.itemId || i.originalName === node.name,
        );
        const token = node.itemId + ":" + node.name;
        const materialGuide =
          (insigniaGuides as Record<string, { method: string; tasks: FarmTask[] }>)[node.itemId] ||
          materialGuides[node.itemId as keyof typeof materialGuides];
        const routes = item?.acquisitionRoutes || [];
        const activeRoute =
          routes.find((r) => r.id === routeIds[token]) || routes[0];
        return (
          <div className="fv2-material-row">
            <label aria-label={"Đã có " + node.name}>{checkbox}</label>
            <details
              className="fv2-material-source"
              open={opened === token}
              onToggle={(event) => {
                if (event.currentTarget.open) setOpened(token);
                else setOpened((current) => (current === token ? "" : current));
              }}
            >
              <summary
                aria-controls={id + "-" + node.itemId}
                aria-label={`Cách lấy ${node.name}, số lượng ${node.quantity}`}
                title={`Cách lấy ${node.name} · ×${node.quantity.toLocaleString("vi-VN")}`}
                onClick={(event) => {
                  event.preventDefault();
                  setOpened(opened === token ? "" : token);
                }}
              >
                {image}
                <span>{node.name}</span>
                <strong>×{node.quantity.toLocaleString("vi-VN")}</strong>
              </summary>
              {opened === token && (
                <div className="fv2-material-facts" id={id + "-" + node.itemId}>
                  {!!node.sourceDetails?.length && <aside className="fv2-material-evidence" aria-label={`Nguồn lấy ${node.name}`}>
                    {node.sourceDetails.map((source, index) => <div key={index}>
                      {source.monster && <p>{source.monster}</p>}
                      {source.mapJoin && <p><b>Map:</b> <code>{source.mapJoin}</code></p>}
                      {!!source.unlockRequirements?.length && <ul>{source.unlockRequirements.map((line, row) => <li key={row}>{line}</li>)}</ul>}
                      {source.evidence?.map((evidence, sourceIndex) => <p key={sourceIndex}><a href={evidence.url} target="_blank" rel="noreferrer">Nguồn hướng dẫn farm</a></p>)}
                    </div>)}
                  </aside>}
                  {item ? (
                    <>
                      {routes.length > 1 && (
                        <div
                          className="fv32-route-picker"
                          role="group"
                          aria-label={"Cách lấy " + node.name}
                        >
                          {routes.map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              aria-pressed={r.id === activeRoute?.id}
                              onClick={() =>
                                setRouteIds((current) => ({
                                  ...current,
                                  [token]: r.id,
                                }))
                              }
                            >
                              {r.method}
                              {r.questReward
                                ? " · " + r.questReward
                                : r.location
                                  ? " · " + r.location
                                  : ""}
                            </button>
                          ))}
                        </div>
                      )}
                      {activeRoute && <FarmRouteFacts route={activeRoute} />}
                      {!item.acquisitionRoutes.length && (
                        <p>
                          {item.acquisitionBrief?.text ||
                            "Chưa có cách nhận đã xác minh."}
                        </p>
                      )}
                      {!!item.prerequisites?.length && (
                        <ul>
                          {item.prerequisites.map((p, n) => (
                            <li key={n}>
                              <a href={p.source}>{p.value}</a>
                            </li>
                          ))}
                        </ul>
                      )}
                      <button
                        className="fv2-linkbutton"
                        type="button"
                        onClick={() => onItemClick(item.id)}
                      >
                        Xem {item.name}
                      </button>
                    </>
                  ) : materialGuide ? (
                    <FarmRouteFacts
                      route={{
                        id: node.itemId,
                        regionId: null,
                        method: materialGuide.method,
                        steps: [],
                        sources: [],
                        farmTasks: materialGuide.tasks as FarmTask[],
                      }}
                    />
                  ) : (
                    <p>
                      Quái drop, Quest, NPC, map và điều kiện: chưa có thông tin
                      đã xác minh trong cache.
                    </p>
                  )}
                </div>
              )}
            </details>
          </div>
        );
      }}
    />
  );
}
