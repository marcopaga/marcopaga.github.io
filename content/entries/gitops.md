---
title: "Gitops"
contentLanguage: "de"
date: 2022-04-12T08:17:03+01:00
lastmod: 2022-04-12T08:17:03+01:00
description: "Comprehensive guide to implementing GitOps with Flux CD and Kubernetes. Learn about Infrastructure as Code principles, pull-based deployments, GitOps workflows, and practical examples for modern cloud-native deployments."
summary: "A deep dive into GitOps methodology using Flux CD, covering IaC principles, declarative deployments, and practical Kubernetes examples."
tags: ["GitOps", "Kubernetes", "FluxCD", "DevOps", "Infrastructure as Code", "CI/CD", "CNCF"]
topics: ["Kubernetes", "GitOps", "CI/CD", "Cloud-Native", "DevOps"]
category: "DevOps & Infrastructure"
author: "Marco Paga"
keywords: "GitOps, FluxCD, Kubernetes, Infrastructure as Code, IaC, declarative deployments, pull-based deployment, CNCF, DevOps, continuous deployment"
---

{{<tableOfContents>}}

## Was ist GitOps?
GitOps betrachtet den Auslieferungsprozess von Software auf den verschiedenen Stages von einer Entwicklungsumgebung bis hin zu einer produktiven Umgebung. Wie der Name schon vermuten lässt, wird git als Versionskontrollsystem verwendet und bildet damit die revisionssichere Historie ab. Alle Änderungen werden über diesen nachvollziehbaren Weg in eine Umgebung gebracht. Weiter gedacht wird die Umgebung an sich genau so erstellt und verwaltet.
## Warum?
Agile Softwareentwicklung und Lean Ansätze im allgemeinen Leben von einem schnellen Feedbackzyklus. Anforderungen werden umgesetzt und schnell in die produktive Nutzung überführt, so dass wir aus der Benutzung lernen können. Daher soll die Auslieferung von Software so einfach wie möglich, und vor allem ohne manuelle Eingriffe, erfolgen können. Wie kann man das erreichen?



## Was war nochmal Infastructure as Code?
Ein Ansatz der schon lange dafür genutzt werden kann ist Infrastructure as Code oder kurz IaC. Die Infrastruktur, dazu gehören beispielsweise virtuelle Maschinen, Cloud Funktionen und weitere Services genauso wie auch die auszuführende Software, wird in einer Tool-spezifischen Beschreibungssprache definiert. Diese Beschreibung wird interpretiert um den gewünschten Zielzustand herzustellen.
Zur Kategorisierung dieser Tools sind zwei Dimensionen nutzbar. 
Eine Dimension ist die Unterscheidung zwischen Push und Pull basierten Tools und zur weiteren Unterscheidung die prozedural arbeitenden Tools und deklarative Tools sinnvoll.
Push-basierte Tools wie z.B. Terraform und Ansible werden durch einen Nutzer oder Prozess aktiv gestartet um den aktuell definierten Stand auf den definierten Zielumgebungen herzustellen. Pull-basierte Werkzeuge hingegen sind ständig aktiv und werden einen neuen Zielzustand herstellen wenn dieser bekannt gemacht wurde; ein Beispiel hierfür ist Chef.
Jetzt zum nächsten Unterscheidungsmerkmal und zwar geht es dabei um die Herstellung des Zielzustands, denn auch hierbei gibt es zwei unterschiedliche Herangehensweisen. 
Ansible beschreibt prozedural den Weg zum Zielzustand wohingegen Terraform den Zielzustand deklarativ beschreibt. Bei Ansible schreibe ich - stark vereinfacht dargestellt - idempotente Kommandos welche Schritt für Schritt Tools ausführen und den Status des Systems beeinflussen.
Für Terraform definiere ich hingegen in der Beschreibungssprache ein System und das Tool erstellt beim Aufruf die Sicht auf den aktuellen Zustand und bildet eine Differenz zu dem gewünschten Zielzustand. Dieser Unterschied zum Zielzustand wird dann durch das Tool angepasst.
Die Versionierung des IaC Codes ist in der Praxis normal und gehört zu einem professionell gepflegten Softwareprojekt dazu genauso wie es normal ist den Sourcecode an sich in git zu hinterlegen. Auf diese Weise erhalten wir im Zusammenspiel ein reproduzierbares Deployment der Anwendungen von der Entwicklungsumgebung bis zur produktiven Umgebung wenn alles über IaC Tools abgebildet ist und manuelle Eingriffe nicht vorkommen.

## GitOps
Nachdem wir uns einen Überblick der IaC Tools verschafft haben können wir jetzt mit einem gemeinsamen Verständnis einen Blick auf GitOps werfen. Wie der Name schon sagt wird Git als Versionskontrollsystem (VCS) eingesetzt, wobei statt git an der Stelle auch durch andere VCS genutzt werden können, wenn man bereit ist das Tooling selbst zu bauen. Ops meint in diesem Fall die Bereitstellung der benötigten Infrastruktur und Software für einen Endnutzer.
In Summe haben wir damit eine versionierte Deploymentumgebung mit der dazugehörigen Software.
Entstanden und gewachsen ist diese Idee im Umfeld von Kubernetes weil es sich nahtlos in das vorhandene Ökosystem einfügt. Kubernetes arbeitet mit Beschreibungen des Zielzustandes, so dass alles innerhalb eines Clusters beschrieben wird und Operator-Komponenten im Hintergrund den gewünschten Zustand anlegen. Damit haben wir die erste Gemeinsamkeit zu deklarativen IaC Tools. Da GitOps Tools selbst in Kubernetes beheimatet sind ist keine konzeptuelle Lücke zwischen dem Tool und der Umgebung vorhanden denn diese sind homogen eingebettet.
Allgemein arbeiten die GitOps Tools pull basiert und rollen die Änderungen automatisch aus. Eine Kontrolle des Roll-Outs erfolgt in diesem Fall durch das Branch Management innerhalb des Git Repositories welche zum Beispiel durch Branch-Permissions und Pull-Requests mit Qualitätschecks sicher gestellt werden können. Auf diese Weise ist es möglich ein qualitätsgesichertes, reproduzierbares und nachvollziehbares Deployment zu leben.

## Flux CD
FluxCD ist ein CNCF Incubating Projekt das einen GitOps Kubernetes Operator bereitstellt, den ich gerne im folgenden nutzen möchte.
Vorweg eine Einordnung der Historie des Projekts weil es sonst bei einer Websuche leicht zur Verwirrung kommen könnte.
## Flux Version 2
Mit Argo CD, ebenfalls ein GitOps Tool, wurde  Ende 2019 eine Kooperation bekannt gegeben, daher hatte ich vermutet, dass diese beiden Tools verschmelzen würden. Das ist nicht passiert, jedoch haben FluxCD und Argo  CD gemeinsam an einem zentralen Bestandteil und zwar der GitOps-Engine[FN](https://github.com/argoproj/gitops-engine) gearbeitet. Das damit verbundene Ziel dieses Projekts war die Gemeinsamkeiten der verschiedenen GitOps Tools einmal zu implementieren und diese Engine in den Tools zu verwenden. Das Flux Team hat sich im Laufe des Projekts gegen dessen Verwendung entschieden uns stattdessen das GitOps Toolkit implementiert und in Flux eingesetzt. Bei genauer Betrachtung der Flux Manifeste findet man Referenzen auf „gotk“ womit das „GitOps ToolKit“ gemeint ist.
Das FluxCD Projekt hat stattdessen die wichtigsten Erkenntnisse aus diesem Projekt genutzt um Flux 2 von Grunde auf neu zu implementieren.
Wichtig hervorzuheben ist die Neuimplementierung der Version 2, denn bei einer Websuche nach Flux gelangt man erratisch zu Beiträgen die sich auf die Vorversion beziehen die mich immer wieder in die Irre geleitet haben.
## Komponenten
Die Hauptkomponente ist der Flux Operator, der in einem Kubernetes Cluster deployed wird. Dieser Operator ist eine aktive Komponente und agiert im Rahmen des Kubernetes Clusters mit den zugewiesenen Berechtigungen, wie jeder andere Workload. Der Operator wird bei der Installation mit einem Git-Repository verknüpft, so dass die Konfiguration innerhalb des Clusters angewendet wird. Die Verknüpfung bezieht sich auf ein Verzeichnis in einem Branch der den Zielzustand definiert.
Genau gesagt handelt es sich bei Flux um eine Sammlung von Controllern die zusammenarbeiten um die Aufgabe umzusetzen. Dies entspricht dem Kubernetes Konzept und ist auch bei den verschiedenen Kernkomponenten so zu umgesetzt. Zu nennen sind der source-controller, notification-controller, kustomize-controller und helm-controller. 
Interessant zu erwähnen ist auch noch, dass die Flux Installation an sich ebenfalls automatisch in dem Git Repository abgelegt wird. Durch diesen einfachen Schritt ist die Installation des Tools an sich ebenfalls nachvollziehbar abgelegt und entspricht damit auch den GitOps Prinzipien.
## Konzepte
An dieser Stelle ist ein Blick auf die grundlegenden Konzepte von Flux wichtig um zu verstehen wie Flux arbeitet und zu konfigurieren ist. 
Das wichtigste Element ist ein `Source` das genutzt wird um die Quelle für ein Deployment zu definieren. Diese Quellen werden periodisch von Flux angefragt und auf Änderungen überprüft um flexibel auf diese Änderungen reagieren zu können.
Das kann, wenig überraschend, ein `GitRepository`sein und darüber hinaus auch noch ein `HelmRepository`und ein `Bucket`sein.
Ein neuer Git-Commit auf dem Quellbranch wird automatisch erkannt und verarbeitet. Wenn ein `HelmRepository` konfiguriert ist wird Flux es im Rahmen der Konfiguration überwachen und je nach konfiguriertem Versionsparameter kann Flux sogar eine neue Version automatisch nutzen und ausrollen.
Ein weiteres Element ist eine `Kustomization` die auch in Form einer CRD abgebildet ist, welche verwendet wird um zu deployende Ressourcen zu definieren. Diese Kustomizations werden regelmäßig überprüft und automatisch in den Zustand des GitRepositories überführt falls eine Abweichung eingetreten ist. Diese Objekte können mit Abhängigkeitsbeziehungen untereinander verknüpft werden um eine Installationsreihenfolge zu beschreiben. Es ist sehr wichtig hier zu unterstreichen, dass es sich um ein Flux-CRD aus der API `kustomize.toolkit.fluxcd.io/v1beta1` handelt und nicht die bekannten von [https://kustomize.io](https://kustomize.io).

## „Hello, World!“
Zum Start schauen wir uns ein einfaches Beispiel an: Das Ziel ist es eine Applikation über einfache Kubernetes Manifeste in ein Cluster zu deployen und mit Flux zu aktualisieren.
![](Paga-Gitops-Abbildung%201.png)
Was brauchen wir dafür?
1) Git Repository
Es bietet sich an ein öffentliches GitHub Repository für einen ersten Test zu verwenden. Der Zugriff auf das Cluster muss für die Flux Installation möglich sein um auch Änderungen wieder zurückzuspielen, daher muss für das Repository ein Personal Access Token (PAT) mit den Scopes `repo_status`und`public_repo`angelegt werden. Das erstellte Token werden wir für das Bootstrapping verwenden.
2) Kubernetes Cluster
Für einen ersten lokalen Test ist ein k3d Cluster völlig ausreichend. Die Installation erfolgt z.B. mit `brew install k3d`. Nach der Installation ist es einfach mit einem Kommando ein Cluster mit einer Portfreigabe zu Erstellen und zu starten: `k3d cluster create -p "8081:80@loadbalancer" --agents 2`.
3) Flux CLI
Als letztes benötigen wir noch die Flux CLI die ebenfalls über ein Befehl installierbar ist:  `brew install fluxcd/tap/flux`

Jetzt haben wir erstmal ein leeres GitHub-Repository erstellt und ein Cluster ohne Workload erstellt. Jetzt können wir diese drei Elemente durch einen Flux Bootstrap verbinden. Dies sorgt für die Installation von Flux in dem lokalen k3d Cluster mit einer Verknüpfung zum angegebenen GitHub Repository.

```yaml
GITHUB_TOKEN=${{ secrets.FLUX_GITHUB_TOKEN }} flux bootstrap github \
          --owner=${{ github.repository_owner }} \
          --repository=${{ github.event.repository.name }} \
          --branch=${{ steps.vars.outputs.branch_name }} \
          --private=false \
          --personal=true \
          --token-auth \
          --path=clusters/local
```

Im Cluster sind in dem Namespace `flux-system` schon die Controller aufgetaucht und aktiv.
Schau mal in das GitHub Repository nachdem das Kommando durchgelaufen ist und wundere dich nicht, dass da in dem Verzeichnis `clusters/local/flux-system` Dateien aufgetaucht sind. Diese beschreiben die Flux Installation und sind für dich der Startpunkt um die eigenen Installationen vorzunehmen.
Bei einem Blick in die Dateien sieht man sehr gut wie alles aufgebaut ist. Die Datei `kustomization.yaml` ist der Einsprungspunkt und referenziert nacheinander die Dateien `gotk-components.yaml` und `gotk-sync.yaml`aus dem gleichen Verzeichnis.
Die Datei `gotk-components.yaml`beinhaltet alle Elemente der Flux Installation angefangen vom Namespace, über CRDs und NetworkPolicies bis hin zu Controller-Deployments.
Die Datei `gotk-sync.yaml` nutzt CRDs aus der ersten Datei und referenziert das oben angegebene GitRepository. Darüber hinaus ist dort die erste `Kustomization` zu finden die ausgewertet wird und zwar referenziert diese das `clusters/local` Verzeichnis und erlaubt uns damit dort unsere Konfiguration abzulegen.
In diesem genannten Verzeichnis können wir nun die weiteren Installations ablegen welche weitere Komponenten installiert. In meinem Beispiel[](https://github.com/marcopaga/tekton-pipeline-and-task-test/tree/main/clusters/local "1") habe ich das sehr pragmatisch gemacht in dem ich in diesem Verzeichnis die Kustomizations angelegt welche die gewünschten Quellen installiert und untereinander verknüpft. Hier zu sehen ist die erste Kustomization welche die erste Installation vornimmt.

```yaml
apiVersion: kustomize.toolkit.fluxcd.io/v1beta1
kind: Kustomization
metadata:
  name: tekton-base
  namespace: flux-system
spec:
  interval: 5m0s
  sourceRef:
    kind: GitRepository
    name: flux-system
  path: ./tekton-base
  prune: true
  validation: client
```

In dem Verzeichnis `./tekton-base` benutze ich dann eine Kustomization aus der Kustomize.io Welt um die eigentliche Installation vorzunehmen. Hier einmal beispielhaft zu sehen.

```yaml
apiVersion: kustomize.config.k8s.io/v1beta1
kind: Kustomization
resources:
- https://storage.googleapis.com/tekton-releases/pipeline/previous/v0.34.1/release.yaml
- https://github.com/tektoncd/dashboard/releases/download/v0.25.0/tekton-dashboard-release.yaml
```

Auf diese Weise werden die Dateien und die beinhalteten Manifeste eingespielt und genutzt werden. Den aktuellen Zustand kann man während einer Installation über die Kommandozeile verfolgen: `kubectl get Kustomization -n flux-system`.
Mit diesen einfachen Bausteinen können nun weitere Installationen erfolgen und ein komplexes System aufgebaut werden.

## Fazit und Ausblick
Wir konnten mit wenig Aufwand mit Flux ein Installationsrezept nach GitOps Prinzipien aufbauen und beliebig ausrollen. Da Flux Pull-basiert arbeitet können wir mit diesem Tool sehr gut eine große Anzahl von Clustern mit der Installation versorgen.
Aus meiner Sicht ist es ein gutes Werkzeug für Personen mit einem Fokus auf die Infrastruktur, denn dort fügt es sich sehr gut in den Werkzeugkasten ein weil es mit wenig Overhead genutzt werden kann.
