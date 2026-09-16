import { Injectable } from '@angular/core';
import { EcosystemPackage, CodeExample } from '../models/site.model';

@Injectable({
  providedIn: 'root'
})
export class SiteService {
  getMissionStatement(): string {
    return `Sole.jl offers a path for learning from tabular and non-tabular data — time series, images, graphs, text — using symbolic techniques. It provides a framework for symbolic, transparent, and interpretable machine learning. Long live transparent modeling! Symbolic ML tooling is currently scattered across languages and frameworks; Sole.jl aims to unify it.`;
  }

  getEcosystemPackages(): EcosystemPackage[] {
    return [
      { name: 'SoleData', description: 'Logiset data structure for complex symbolic data', githubLink: 'https://github.com/aclai-lab/SoleData.jl', isCore: true },
      { name: 'SoleLogics', description: 'Computational logic in Julia, multimodal and propositional', githubLink: 'https://github.com/aclai-lab/SoleLogics.jl', isCore: true },
      { name: 'SoleModels', description: 'Foundational symbolic models and decision rules', githubLink: 'https://github.com/aclai-lab/SoleModels.jl', isCore: true },
      { name: 'SoleFeatures', description: 'Feature extraction and temporal/spatial relations', githubLink: 'https://github.com/aclai-lab/SoleFeatures.jl', isCore: false },
      { name: 'SolePostHoc', description: 'Post-hoc explainability and rule extraction', githubLink: 'https://github.com/aclai-lab/SolePostHoc.jl', isCore: false },
      { name: 'ModalDecisionTrees', description: 'Decision trees based on modal logic', githubLink: 'https://github.com/aclai-lab/ModalDecisionTrees.jl', isCore: false },
      { name: 'ModalDecisionLists', description: 'Decision lists based on modal logic', githubLink: 'https://github.com/aclai-lab/ModalDecisionLists.jl', isCore: false },
      { name: 'ModalAssociationRules', description: 'Association rule mining with modal logic', githubLink: 'https://github.com/aclai-lab/ModalAssociationRules.jl', isCore: false },
    ];
  }

  getCodeExamples(): CodeExample[] {
    return [
      {
        title: 'Propositional pipeline',
        description: 'Parse a formula, build a TruthDict interpretation, and check it.',
        code: `julia> φ1 = parseformula("¬(p ∧ q)")
SyntaxBranch: ¬(p ∧ q)

julia> I = TruthDict(["p" => true, "q" => false])
TruthDict with values:
┌────────┬────────┐
│      q │      p │
│ String │ String │
├────────┼────────┤
│      ⊥ │      ⊤ │
└────────┴────────┘

julia> check(φ1, I)
⊤`
      },
      {
        title: 'Modal-logic (Kripke) pipeline',
        description: 'Build a SimpleModalFrame from worlds/edges, assign a TruthDict valuation per world, combine into a KripkeStructure, parse a modal formula, and check it across every world.',
        code: `julia> using Graphs

julia> worlds = World.(1:5);
julia> edges = Edge.([(1,2), (1,3), (2,4), (3,4), (3,5)]);
julia> fr = SimpleModalFrame(worlds, Graphs.SimpleDiGraph(edges))

julia> @atoms p q
julia> valuation = Dict([
         worlds[1] => TruthDict([p => true, q => false]),
         worlds[2] => TruthDict([p => true, q => true]),
         worlds[3] => TruthDict([p => true, q => false]),
         worlds[4] => TruthDict([p => false, q => false]),
         worlds[5] => TruthDict([p => false, q => true]),
       ]);

julia> K = KripkeStructure(fr, valuation);
julia> φ = parseformula("◊(p ∧ q)");

julia> [w => check(φ, K, w) for w in worlds]
5-element Vector{Pair{World{Int64}, Bool}}:
 World{Int64}(1) => 1
 World{Int64}(2) => 0
 World{Int64}(3) => 0
 World{Int64}(4) => 0
 World{Int64}(5) => 0`
      }
    ];
  }

  getSoleLogicsLesson() {
    return {
      title: 'SoleLogics.jl Lesson',
      description: 'SoleLogics.jl provides a fresh codebase for computational logic, featuring easy manipulation of propositional and (multi)modal logics, logical formulas, interpretations (e.g., Kripke structures), and algorithms for finite model checking.',
      sections: [
        {
          title: 'Parsing and manipulating Formulas',
          description: 'Easily parse logical formulas from strings and manipulate syntax trees.',
          code: `julia> φ1 = parseformula("¬p∧q∨(s∨z)")
SyntaxBranch: (¬p ∧ q) ∨ s ∨ z

julia> syntaxstring(φ1; parenthesize_commutatives = true)
"(¬p ∧ q) ∨ (s ∨ z)"

julia> filter(ψ -> height(ψ) == 1, subformulas(φ1))
2-element Vector{SyntaxTree}:
 SyntaxBranch: ¬p
 SyntaxBranch: s ∨ z`
        },
        {
          title: 'Generating random formulas',
          description: 'Generate random propositional or modal formulas of a specific height and alphabet.',
          code: `julia> using Random
julia> height = 2;
julia> alphabet = @atoms p q

julia> randformula(Random.MersenneTwister(507), height, alphabet, SoleLogics.BASE_PROPOSITIONAL_CONNECTIVES)
SyntaxBranch: p → q ∧ q

julia> randformula(Random.MersenneTwister(4267), height, alphabet, SoleLogics.BASE_MODAL_CONNECTIVES)
SyntaxBranch: ◊□p`
        },
        {
          title: 'Model checking: Propositional logic',
          description: 'Check if a formula is satisfied by a propositional interpretation (TruthDict).',
          code: `julia> φ1 = parseformula("¬(p ∧ q)")
SyntaxBranch: ¬(p ∧ q)

julia> I = TruthDict(["p" => true, "q" => false])
TruthDict with values:
┌────────┬────────┐
│      q │      p │
│ String │ String │
├────────┼────────┤
│      ⊥ │      ⊤ │
└────────┴────────┘

julia> check(φ1, I)
⊤`
        },
        {
          title: 'Model checking: Modal logic K',
          description: 'Evaluate modal formulas across different worlds in a Kripke structure.',
          code: `julia> using Graphs
julia> worlds = World.(1:5);
julia> edges = Edge.([(1,2), (1,3), (2,4), (3,4), (3,5)]);
julia> fr = SimpleModalFrame(worlds, Graphs.SimpleDiGraph(edges))

julia> @atoms p q
julia> valuation = Dict([
         worlds[1] => TruthDict([p => true, q => false]),
         worlds[2] => TruthDict([p => true, q => true]),
         worlds[3] => TruthDict([p => true, q => false]),
         worlds[4] => TruthDict([p => false, q => false]),
         worlds[5] => TruthDict([p => false, q => true]),
       ]);

julia> K = KripkeStructure(fr, valuation);
julia> φ = parseformula("◊(p ∧ q)");

julia> [w => check(φ, K, w) for w in worlds]
5-element Vector{Pair{World{Int64}, Bool}}:
 World{Int64}(1) => 1
 World{Int64}(2) => 0
 World{Int64}(3) => 0
 World{Int64}(4) => 0
 World{Int64}(5) => 0`
        },
        {
          title: 'Temporal modal logics',
          description: 'Work with temporal logic relations (LTL, Interval Algebra, Region Connection Calculus).',
          code: `julia> # An interval frame consisting of all intervals over 10 (evenly spaced) points
julia> fr = FullDimensionalFrame((10, ), Interval{Int64});

julia> # Interval Algebra (IA) relation \`L\` (later)
julia> accessibles(fr, Interval(3, 5), IA_L) |> collect
15-element Vector{Interval{Int64}}:
 Interval{Int64}(6, 7)
 Interval{Int64}(6, 8)
 ...`
        }
      ]
    };
  }

  getSoleDataLesson() {
    return {
      title: 'SoleData.jl Lesson',
      description: 'SoleData.jl provides logiset structures optimized for finite model checking across many formulas, acting as the symbolic counterpart to Machine Learning datasets.',
      sections: [
        {
          title: 'Propositional Logic',
          description: 'Symbolic AI treats tabular datasets (like the Iris dataset) as a set of propositional interpretations (PropositionalLogiset).',
          code: `julia> using SoleData, MLJBase;

julia> X = PropositionalLogiset(MLJBase.load_iris())
PropositionalLogiset (6.16 KBs)
├ # instances:                  150
├ # features:                   5
└ Table: ...

julia> φ = parseformula(
           "sepal_length > 5.8 ∧ sepal_width < 3.0 ∨ target == \\"setosa\\"";
           atom_parser = a->Atom(parsecondition(SoleData.ScalarCondition, a; featuretype = SoleData.VariableValue))
       )
SyntaxBranch: (sepal_length > 5.8 ∧ sepal_width < 3.0) ∨ target == setosa

julia> check(φ, X, 10) # Check the formula on a single instance
true

julia> satmask = check(φ, X); # Check the formula on the whole dataset

julia> slicedataset(X, satmask)
PropositionalLogiset (3.66 KBs)
├ # instances:                  79
├ # features:                   5
└ Table: ...`
        },
        {
          title: 'Modal Logic on Non-Tabular Data',
          description: 'Treat non-tabular datasets (e.g., time-series like NATOPS) as sets of interpretations (logisets) of modal logics that express relational patterns (like Interval Algebra).',
          code: `julia> Xdf, y = SoleData.load_arff_dataset("NATOPS");

julia> X = scalarlogiset(Xdf)
SupportedLogiset with 1 support (343.08 MBs)
├ worldtype:                   SoleLogics.Interval{Int64}
├ featvaltype:                 Float64
├ featuretype:                 SoleData.AbstractUnivariateFeature
├ frametype:                   SoleLogics.FullDimensionalFrame{1, SoleLogics.Interval{Int64}}
├ # instances:                 360
├ usesfullmemo:                true
├[BASE] UniformFullDimensionalLogiset of channel size (51,) (342.91 MBs)
│ ├ size × eltype:              (51, 51, 360, 48) × Float64
│ └ features:                   48 -> SoleData.AbstractUnivariateFeature[max[V1], min[V1], max[V2], min[V2], ..., min[V22], max[V23], min[V23], max[V24], min[V24]]
└[SUPPORT 1] FullMemoset (0 memoized values, 174.42 KBs))

julia> φ = parseformula(
           "⟨G⟩(min[V1] > -0.54 ∧ ⟨L⟩(max[V3] < -0.78 ∨ min[V5] > -0.84))",
           SoleLogics.diamondsandboxes(SoleLogics.IARelations);
           atom_parser = a->Atom(parsecondition(SoleData.ScalarCondition, a; featvaltype = Float64)),
       );
SyntaxBranch: ⟨G⟩(min[V1] > -0.54 ∧ ⟨L⟩(max[V3] < -0.78 ∨ min[V5] > -0.84))

julia> syntaxstring(φ; variable_names_map = names(Xdf)) |> println
⟨G⟩(min[X[Hand tip l]] > -0.54 ∧ ⟨L⟩(max[Z[Hand tip l]] < -0.78 ∨ min[Y[Hand tip r]] > -0.84))

julia> check(φ, X) # Query each instance
360-element Vector{Bool}:
 1
 1
 1
 ...`
        }
      ]
    };
  }
}
