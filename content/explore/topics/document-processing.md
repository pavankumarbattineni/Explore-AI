# plain
You look at a page with two columns, a table and a footnote. In a split second you see what belongs together.

A program sees something else entirely. In a PDF it says: put an "R" here, an "e" 4 millimetres further right. The file often knows nothing of words, lines or tables. And a scanned page is only a picture. Read naively from left to right, two columns become nonsense.

**Document processing** recovers what your eye does at once: what is the heading, what comes after what, which number belongs to which row?

It sounds like preparatory work. In practice it decides everything. A search can't find what was read wrongly, and the best model can't calculate with a table that has fallen apart.
# how
```steps
Recognise: Word, web page, PDF with real text, or just a picture?
Straighten: Rotate, clean and improve scans.
Layout: Find headings, columns, tables, figures and footers.
Read: Take the text from the file, or recognise it (OCR).
Order: Establish the reading order.
Rebuild: Tables, formulas, lists and headings as Markdown, HTML or JSON.
Prove: Keep the page and position, so that answers can point to them.
```

### Four families
| Family | How | Good for | Examples |
|---|---|---|---|
| **Rules** | Read positions directly | Clean, digital PDFs. Very fast | [PyMuPDF](tool:pymupdf), [pdfplumber](tool:pdfplumber), [pypdf](tool:pypdf), [LiteParse](tool:liteparse) |
| **Classic OCR** | Recognise characters | Simple scans | [Tesseract](tool:tesseract), [PaddleOCR](tool:paddleocr), [EasyOCR](tool:easyocr), [docTR](tool:doctr) |
| **Layout pipelines** | Several small models in a row | Reports, papers, mixed collections | [Docling](tool:docling)[^2408.09869], [MinerU](tool:mineru)[^2409.18839], [Marker](tool:marker), [Unstructured](tool:unstructured) |
| **Vision-language models** | A model looks at the page and writes it out | Handwriting, forms, difficult tables | [olmOCR](tool:olmocr)[^2502.18443], [DeepSeek-OCR](tool:deepseek-ocr)[^2510.18234], [GLM-OCR](tool:glm-ocr), [Mistral OCR](tool:mistral-ocr), [LlamaParse](tool:llamaparse), [Reducto](tool:reducto) |

**From the clouds:** [AWS Textract](tool:aws-textract), [Google Document AI](tool:google-document-ai), [Azure Document Intelligence](tool:azure-document-intelligence).
**For special cases:** [Camelot](tool:camelot) and [Tabula](tool:tabula) for tables, [GROBID](tool:grobid) for scientific papers, [Mathpix](tool:mathpix) for formulas, [MarkItDown](tool:markitdown) and [Apache Tika](tool:apache-tika) for Office files.

### The research behind it
LayoutLM brought text and position together[^1912.13318]. Donut did without separate text recognition[^2111.15664], and Nougat read scientific papers with formulas[^2308.13418].

In 2026 the surprise was how small the best readers are. [PaddleOCR-VL-1.6](model:paddleocr-vl-1.6) has under a billion parameters, runs on an ordinary graphics card, and by its authors' own account beats much larger general models on a common test[^2606.03264]. You'll find it in [PaddleOCR](tool:paddleocr), which began as classic OCR.

### A good strategy: mix
Send simple pages through a fast, free tool. Detect difficult ones (no text layer, many tables, little text found) and give only those to a strong one. That often saves 90% of the cost.

### Choosing
Take 30 of your *worst* pages and compare three tools. Published comparisons such as OmniDocBench[^2412.07626] help with orientation. But most scores there are measured by the makers themselves, and the leaders are within a point of each other. Others come straight from sellers: ParseBench[^2604.08538] is by the makers of LlamaParse, which wins it. Its more useful finding is that no method was good at everything.

### Extracting fields
If you want only certain fields (invoice number, sum, date), define a [schema](topic:structured-outputs) and have the position returned too. Check sums with code.

### Watch out
- Vision models can **invent** plausible text. That's worse than a visible error. Compare numbers with a second method.
- Documents may contain **hidden instructions**, such as white text on white.
- Headers and page numbers in the middle of sentences ruin the search.
# maths
**Character error rate.** With the smallest number of replacements $S$, deletions $D$ and insertions $I$ that turn the reading into the original of $N$ characters:

$$
\text{CER}=\frac{S+D+I}{N}
$$

Original "Total 1,280", reading "Tota1 1.28": two replacements (l→1, comma→point) and one missing 0. With $N=11$ that's $3/11=27\%$.

**Why 99% isn't good.** A page has about 2,000 characters. With CER $=1\%$ there are 20 wrong ones per page. The chance that a number of 8 digits is right throughout is $0.99^8=92\%$. Of 100 invoices, 8 would be wrong.

**A check with arithmetic.** If an invoice has the items $a_i$ and the total $T$, test

$$
\Big|\sum_ia_i-T\Big|<0.01
$$

This finds nearly every misread digit, because two errors would have to cancel out exactly. The method costs nothing and beats many an expensive model.

**What mixing saves.** If simple pages cost $0.0001$ dollars and difficult ones $0.01$, and 10% are difficult:

$$
0.9\cdot0.0001+0.1\cdot0.01=0.00109
$$

in place of $0.01$, 89% less.
# wrong
> A PDF contains text.

A PDF contains instructions for drawing characters at certain places. Whether they form words, lines or a table must be worked out, and that's where the errors arise.
