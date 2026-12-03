# @__PROJECT_NAME__/types

Tipos e contratos usados por mais de um app. Cada arquivo em `src/` é importado pelo caminho, sem barrel:

```ts
import type { Order } from "@__PROJECT_NAME__/types/order";
```

Para um app usar este pacote, adicione `"@__PROJECT_NAME__/types": "workspace:*"` às dependências dele.
