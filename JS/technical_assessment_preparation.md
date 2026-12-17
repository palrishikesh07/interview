# Technical Assessment Preparation: Docker, Git, React, and Reasoning

A revision guide based on the questions shared in the assessment screenshots, with explanations, practical examples, and additional practice questions.

## 1. Docker

### 1.1 Original assessment questions

**Q1. How can you specify a non-default entry point for a Docker container?**

**Answer:** Use the `ENTRYPOINT` instruction in a Dockerfile.

```dockerfile
FROM node:20
WORKDIR /app
COPY . .
ENTRYPOINT ["node", "server.js"]
```

`ENTRYPOINT` defines the executable that starts when the container runs.

**Q2. What is the purpose of Docker Machine?**

**Best available answer:** To install Docker on virtual hosts.

Docker Machine was a tool for provisioning and managing Docker hosts, including virtual machines, and installing/configuring the Docker Engine on them. It is now a legacy tool; modern Docker Desktop and cloud/VM tooling are more common.

**Q3. How can you achieve CI/CD using Docker?**

**Answer:** Integrate Docker with CI/CD tools such as Jenkins or GitLab CI.

A typical pipeline:
1. Developer pushes code.
2. CI tool runs tests and linting.
3. Docker builds an image.
4. Image is pushed to a container registry.
5. CD pipeline deploys the image to an environment.

**Q4. What is the main difference between `CMD` and `ENTRYPOINT` in a Dockerfile?**

**Best available option:** `CMD` provides default command/arguments that can be overridden; `ENTRYPOINT` defines the main executable and is not normally replaced by positional arguments supplied to `docker run`.

Example:

```dockerfile
FROM alpine
ENTRYPOINT ["echo"]
CMD ["Hello"]
```

Running `docker run my-image` prints `Hello`.

Running `docker run my-image Hi` prints `Hi`: the runtime argument replaces `CMD` while `ENTRYPOINT` remains `echo`.

To replace the entrypoint itself, Docker supports `docker run --entrypoint ...`. So the quiz option is a simplified explanation, not an absolute rule.

### 1.2 Important Docker concepts

| Concept | Meaning |
|---|---|
| Image | Read-only template used to create containers |
| Container | Running or stopped instance of an image |
| Dockerfile | Instructions used to build an image |
| `FROM` | Selects the base image |
| `WORKDIR` | Sets the working directory |
| `COPY` | Copies files from the build context |
| `RUN` | Executes a command while building the image |
| `EXPOSE` | Documents the port the application listens on |
| `ENV` | Sets an environment variable |
| `CMD` | Supplies default command or arguments |
| `ENTRYPOINT` | Defines the container's main executable |
| Volume | Persists or shares data outside a container's writable layer |
| Network | Allows containers and other endpoints to communicate |
| Registry | Stores and distributes images |

### 1.3 `CMD` vs `ENTRYPOINT`

```dockerfile
FROM node:20
WORKDIR /app
COPY . .
ENTRYPOINT ["node"]
CMD ["server.js"]
```

- Default: `node server.js`
- If started with `docker run image another.js`: `node another.js`
- If started with `docker run --entrypoint npm image start`: the entrypoint is replaced with `npm`.

**Interview tip:** Prefer exec/JSON form (`["node", "server.js"]`) for predictable signal handling and argument behavior.

### 1.4 Useful Docker commands

```bash
docker build -t my-app .
docker images
docker run -d -p 3000:3000 --name my-container my-app
docker ps
docker ps -a
docker logs my-container
docker exec -it my-container sh
docker stop my-container
docker start my-container
docker rm my-container
docker rmi my-app
docker pull nginx
docker push username/my-app:latest
```

### 1.5 Additional Docker practice questions

**Q1. What is the difference between an image and a container?**

Answer: An image is the packaged template; a container is an instance created from that image.

**Q2. Why do we use Docker volumes?**

Answer: To persist data independently of a container's lifecycle and to share data with containers.

**Q3. What does `-p 8080:80` mean?**

Answer: It maps port 8080 on the host to port 80 inside the container.

**Q4. What is a multi-stage Docker build?**

Answer: A build that uses multiple stages, commonly compiling/building in one stage and copying only required output into a smaller runtime image.

**Q5. What is the difference between `COPY` and `ADD`?**

Answer: `COPY` copies files/directories. `ADD` has extra features such as local tar extraction and remote URL support. Prefer `COPY` when those extra features are not needed.

**Q6. What is Docker Compose used for?**

Answer: Defining and running multi-container applications using a YAML configuration file.

**Q7. How can you see a container's logs?**

Answer: `docker logs <container-name-or-id>`.

**Q8. Does `EXPOSE 3000` publish the port to the host?**

Answer: No. It documents the container port. Publish it with `-p`, for example `docker run -p 3000:3000 image`.

---

## 2. Git

### 2.1 Original assessment questions

**Q1. What is a merge conflict in Git?**

**Answer:** A merge conflict occurs when Git cannot automatically combine changes, for example when two branches make incompatible edits to the same part of a file.

Typical resolution:

```bash
git status
# Open the conflicted file and resolve conflict markers
git add <resolved-file>
git commit
```

**Q2. What is Git stash?**

**Answer:** `git stash` temporarily saves changes so you can work on something else without making a commit.

```bash
git stash
git stash list
git stash pop
```

- `git stash`: saves tracked-file changes by default.
- `git stash list`: lists saved stashes.
- `git stash pop`: reapplies the latest stash and removes it from the stash list if successful.
- `git stash apply`: reapplies it but keeps it in the stash list.
- `git stash -u`: also includes untracked files.

**Q3. Which Git command incorporates commits from another branch and rewrites the project history by creating new commits for the commits being replayed?**

**Answer:** `git rebase`.

Example:

```bash
git switch feature
git rebase main
```

Rebase replays the feature branch's commits on top of the latest `main` commit. The replayed commits receive new commit IDs.

### 2.2 Merge vs rebase

| `git merge` | `git rebase` |
|---|---|
| Combines branch histories | Replays commits onto a new base |
| Often creates a merge commit | Usually creates new commit IDs for replayed commits |
| Preserves branch history topology | Produces a more linear history |
| Commonly safe for shared branches | Avoid rebasing commits that others are already depending on |

### 2.3 More useful Git commands

```bash
git status
git branch
git branch -a
git switch -c feature/login
git switch main
git fetch
git pull
git add .
git commit -m "Add login feature"
git log --oneline --graph --all
git diff
git diff --staged
git merge feature/login
git rebase main
git stash
git stash pop
git cherry-pick <commit-id>
git reset --soft HEAD~1
git revert <commit-id>
git push origin feature/login
```

**Important distinction:**
- `git revert` creates a new commit that reverses an earlier commit.
- `git reset` moves the current branch pointer; depending on the option, it can also change the index and working tree.
- `git fetch` downloads remote updates but does not integrate them into your current branch.
- `git pull` fetches and then integrates changes (commonly by merge, or by rebase if configured/requested).

### 2.4 Additional Git practice questions

**Q1. Which command downloads remote changes without merging them into your current branch?**

Answer: `git fetch`.

**Q2. Which command creates a new branch and switches to it?**

Answer: `git switch -c branch-name`.

**Q3. What is the purpose of `git cherry-pick`?**

Answer: It applies the changes introduced by a selected commit onto the current branch, creating a new commit.

**Q4. What is the difference between `git stash pop` and `git stash apply`?**

Answer: Both reapply a stash. `pop` also removes it from the stash list when successful; `apply` keeps it.

**Q5. What is a pull request?**

Answer: A request to review and integrate changes from one branch into another, usually through a collaboration platform.

**Q6. Why should you be careful when rebasing a shared branch?**

Answer: Rebase rewrites commit history. Teammates may have based work on the old commit IDs, causing confusion and integration problems.

---

## 3. React: Quiz application machine-coding exercise

### 3.1 Requirements from the assessment

Build a React quiz application that:
1. Displays one question at a time.
2. Shows multiple-choice radio inputs.
3. Gives every radio input a unique ID: `option1`, `option2`, and so on.
4. Allows one answer to be selected.
5. Checks the answer when Submit is clicked.
6. Displays `Correct!` or `Incorrect!`.
7. Keeps the previous feedback visible when moving to the next question.
8. Displays the final score after all questions are completed.
9. Uses React `useState`.
10. Keeps the supplied question data and required element IDs/classes unchanged.

### 3.2 State design

| State | Purpose |
|---|---|
| `currentQuestion` | Index of the question being displayed |
| `selectedOption` | Selected answer |
| `score` | Number of correct answers |
| `feedback` | Feedback shown after submission |
| `isSubmitted` | Prevents submitting the same question more than once |
| `isCompleted` | Controls the final result screen |

### 3.3 Example implementation

This is a standalone example. In a timed assessment, retain the exact starter data, styles, IDs, and classes supplied by the platform.

```jsx
import React, { useState } from "react";

function QuizApp() {
  const questions = [
    {
      question: "What is the capital of France?",
      options: ["London", "Paris", "Berlin", "Madrid"],
      correct: "Paris",
    },
    {
      question: "What is the capital of Germany?",
      options: ["Berlin", "Munich", "Frankfurt", "Hamburg"],
      correct: "Berlin",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return;

    const current = questions[currentQuestion];

    if (selectedOption === current.correct) {
      setFeedback("Correct!");
      setScore((previousScore) => previousScore + 1);
    } else {
      setFeedback("Incorrect!");
    }

    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (!isSubmitted) return;

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
      setSelectedOption("");
      setIsSubmitted(false);
      // Do not clear feedback if the requirement says
      // previous feedback must remain visible.
    } else {
      setIsCompleted(true);
    }
  };

  if (isCompleted) {
    return (
      <div>
        <h2>
          Quiz Complete! You scored {score} out of {questions.length}!
        </h2>
      </div>
    );
  }

  const current = questions[currentQuestion];

  return (
    <div>
      <div id="question">{current.question}</div>

      <div>
        {current.options.map((option, index) => (
          <div key={option}>
            <input
              type="radio"
              id={`option${index + 1}`}
              name="quizOption"
              value={option}
              checked={selectedOption === option}
              disabled={isSubmitted}
              onChange={() => setSelectedOption(option)}
            />
            <label htmlFor={`option${index + 1}`}>
              {option}
            </label>
          </div>
        ))}
      </div>

      {!isSubmitted ? (
        <button id="submitBtn" onClick={handleSubmit}>
          Submit
        </button>
      ) : (
        <button onClick={handleNext}>
          {currentQuestion === questions.length - 1
            ? "Finish"
            : "Next"}
        </button>
      )}

      <div id="feedback">{feedback}</div>
    </div>
  );
}

export default QuizApp;
```

### 3.4 Common mistakes to avoid

- Do not increment the score every time the user clicks Submit. Guard against repeated submissions.
- Do not clear feedback if the requirement says it must remain visible.
- Reset `selectedOption` when moving to the next question.
- Use a unique `id` for every radio input and match it with `label htmlFor`.
- Use the same `name` for radio buttons belonging to one question.
- Do not show the final score before the last question is completed.
- Do not accidentally render conditional-expression text as a string.

Correct JSX conditional rendering:

```jsx
{isSubmitted ? (
  <button onClick={handleNext}>Next</button>
) : (
  <button onClick={handleSubmit}>Submit</button>
)}
```

Correct dynamic label:

```jsx
{currentQuestion === questions.length - 1 ? "Finish" : "Next"}
```

### 3.5 React concepts to revise

**`useState`:** Stores component state and triggers a re-render when updated.

**Controlled input:** An input whose value is controlled by React state, such as `checked={selectedOption === option}`.

**`map()`:** Renders a list of options from an array.

**Conditional rendering:** Shows different UI depending on state.

**Functional state update:** `setScore(prev => prev + 1)` uses the previous state value safely.

**Keys:** React uses stable keys to identify list items between renders. Prefer a stable unique value such as the option text or an ID.

### 3.6 Additional React machine-coding practice

1. Build a counter with increment, decrement, and reset.
2. Build a searchable list with a controlled input.
3. Build a todo list with add, edit, complete, and delete.
4. Build a tabs component.
5. Build an accordion where one or multiple panels can open.
6. Build a modal with open/close behavior and Escape-key support.
7. Build a debounced search box.
8. Build pagination for a list of records.
9. Build a multi-step form with validation.
10. Build a quiz with a timer and a review screen.

---

## 4. Logical reasoning: queue arrangement

### 4.1 Original question

Five cousins — Alex, Blake, Casey, Dana, and Erin — are standing in a queue. The visible clues include:
- Blake is not first.
- Casey is described as being in a particular position; the exact wording is not fully legible in the screenshot.
- Alex is directly behind Casey.
- Dana is last.
- Erin is not directly behind a person; the exact name is not fully legible.

The screenshot's answer choices are also faint. The earlier answer in the chat should **not** be treated as verified because the clue wording and all answer choices cannot be read reliably from the image.

**How to solve this type of question:**
1. Number positions from 1 to 5.
2. Place any person with a fixed position.
3. If Alex is directly behind Casey, write `Casey = n` and `Alex = n + 1`.
4. Put Dana at position 5 if the clue says Dana is last.
5. Apply the remaining restrictions.
6. Check every clue against each candidate answer.

Do not select an order until every clue is readable and satisfied.

---

## 5. Logical reasoning: task assignment

### 5.1 Original question

A team leader assigns five tasks — T1, T2, T3, T4, and T5 — to Alan, Brenda, Carlos, Diana, and Edgar. Each person receives exactly one task.

Rules:
1. Alan cannot be assigned T1 or T2.
2. Brenda must be assigned a task before Carlos.
3. T4 must be assigned to someone after Diana.
4. Edgar is assigned T5.
5. T1 is the first task.

**Correct answer: Option 1**

| Task | Person |
|---|---|
| T1 | Brenda |
| T2 | Diana |
| T3 | Alan |
| T4 | Carlos |
| T5 | Edgar |

**Check:**
- Alan gets T3, not T1 or T2.
- Brenda gets T1, before Carlos at T4.
- Diana gets T2, before the person assigned T4.
- Edgar gets T5.
- T1 is first.

Why the other visible choices fail:
- Option 2 assigns Edgar to T2 instead of T5.
- Option 3 assigns Diana to T4, so T4 is not assigned to someone after Diana.
- Option 4 assigns Alan to T2, which is prohibited.

---

## 6. Logical reasoning: project pods and capacity

### 6.1 Original question

A six-member team must complete two projects in two weeks.

- Project 1 requires 59 effort points.
- Project 2 requires 30 effort points.
- Weekly capacity:
  - Karl: 15
  - Mark: 8
  - Ellen: 12
  - Sandra: 3
  - Penny: 5
  - Tom: 3

**Correct answer: Option 3**

- Pod 1: Karl, Ellen, and Sandra → Project 1.
- Pod 2: Mark, Penny, and Tom → Project 2.

**Calculation:**

Project 1:
- Weekly capacity = 15 + 12 + 3 = 30 points.
- Two-week capacity = 30 × 2 = 60 points.
- Required = 59 points.
- Result: 60 ≥ 59, so the project can be completed.

Project 2:
- Weekly capacity = 8 + 5 + 3 = 16 points.
- Two-week capacity = 16 × 2 = 32 points.
- Required = 30 points.
- Result: 32 ≥ 30, so the project can be completed.

**Technique:** For resource-allocation questions, calculate each team's weekly capacity, multiply by the number of weeks, and compare it with the project's required effort.

---

## 7. Additional logical reasoning practice

Try solving these before checking the answers.

### Q1. Queue arrangement

Four people — A, B, C, and D — stand in a line.
- A is before B.
- C is immediately after B.
- D is first.

What is the order?

**Answer:** D, A, B, C.

### Q2. Task ordering

Four tasks A, B, C, and D must be completed.
- A must be before C.
- B must be after A.
- D must be last.
- C must be before D.

Give one valid order.

**Answer:** A, B, C, D.

### Q3. Work capacity

A project needs 100 points over 4 weeks. A team member completes 8 points per week. How many such team members are required?

**Answer:** 4 members.

Calculation: One member completes 8 × 4 = 32 points. Three members complete 96, which is insufficient. Four complete 128.

### Q4. Work capacity

A team has three members with weekly capacities of 10, 7, and 5 points. How much work can they complete in 3 weeks?

**Answer:** (10 + 7 + 5) × 3 = 66 points.

### Q5. Relative order

P is before Q. R is after Q. S is before P. Which order satisfies all conditions?

**Answer:** S, P, Q, R.

---

## 8. Extra multiple-choice revision questions

### Docker

**Q1. Which command lists running containers?**

A. `docker images`  
B. `docker ps`  
C. `docker build`  
D. `docker pull`

**Answer:** B — `docker ps`.

**Q2. Which command builds an image from the current directory's Dockerfile?**

A. `docker run .`  
B. `docker start .`  
C. `docker build -t app .`  
D. `docker ps .`

**Answer:** C — `docker build -t app .`.

**Q3. Which Docker feature is commonly used to persist database data?**

A. Volume  
B. CMD  
C. ENTRYPOINT  
D. EXPOSE

**Answer:** A — Volume.

**Q4. What does `docker exec -it container sh` do?**

A. Deletes the container  
B. Opens an interactive shell inside a running container  
C. Builds an image  
D. Publishes a port

**Answer:** B.

### Git

**Q5. Which command shows the current working-tree status?**

A. `git log`  
B. `git status`  
C. `git push`  
D. `git clone`

**Answer:** B — `git status`.

**Q6. Which command creates a new commit that reverses an earlier commit?**

A. `git revert`  
B. `git stash`  
C. `git fetch`  
D. `git branch`

**Answer:** A — `git revert`.

**Q7. Which command displays a compact commit history?**

A. `git status --short`  
B. `git log --oneline`  
C. `git add --all`  
D. `git stash list`

**Answer:** B — `git log --oneline`.

**Q8. Which command downloads a repository for the first time?**

A. `git merge`  
B. `git clone`  
C. `git rebase`  
D. `git reset`

**Answer:** B — `git clone`.

### React

**Q9. Which hook is used to manage local component state?**

A. `useMemo`  
B. `useState`  
C. `useRef`  
D. `useEffect`

**Answer:** B — `useState`.

**Q10. Why does React require keys when rendering lists?**

A. To style list items  
B. To help identify items between renders  
C. To call APIs  
D. To prevent all re-renders

**Answer:** B.

**Q11. What is a controlled input?**

A. An input whose value is managed by React state  
B. An input that cannot be edited  
C. An input managed only by CSS  
D. An input that automatically submits

**Answer:** A.

**Q12. Which method is commonly used to render an array of items in React?**

A. `filter()` only  
B. `map()`  
C. `reduce()` only  
D. `sort()`

**Answer:** B — `map()`.

---

## 9. Quick last-minute revision sheet

| Topic | Remember |
|---|---|
| Docker entrypoint | `ENTRYPOINT` |
| Docker default arguments | `CMD` |
| Docker Machine | Legacy tool for provisioning/managing Docker hosts |
| Docker CI/CD | Jenkins, GitLab CI, image registry, deployment |
| Docker persistent data | Volumes |
| Git merge conflict | Git cannot automatically combine conflicting edits |
| Git stash | Temporarily stores uncommitted changes |
| Git rebase | Replays commits on a new base and rewrites commit IDs |
| Git revert | Creates a new commit reversing an earlier commit |
| Git fetch | Downloads remote updates without integrating them |
| React state | `useState` |
| React list rendering | `map()` |
| React radio input | Controlled with `checked` and `onChange` |
| React list key | Stable identity for each item |
| Reasoning questions | Convert clues into positions and constraints |
| Capacity questions | Weekly capacity × number of weeks |

## 10. Suggested practice order

1. Revise Docker basics, `CMD`, `ENTRYPOINT`, volumes, networking, and Compose.
2. Practise Git merge, rebase, stash, revert, reset, fetch, and pull.
3. Build the React quiz app without looking at the example.
4. Solve 5–10 queue and task-ordering puzzles.
5. Solve resource-allocation questions using capacity calculations.
6. Revisit every incorrect answer and explain why the distractors are wrong.

**Note on source accuracy:** The task-assignment and project-capacity answers are checkable from the visible question text. The queue question's exact clue wording and options are not sufficiently legible in the screenshot, so its answer has deliberately been left unverified rather than guessed.
