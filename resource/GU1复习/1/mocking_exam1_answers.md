Mock Exam 1 – Full Answers, Detailed Explanations & Knowledge Points

Section 1 – Multiple Choice (1 mark each)

## 1. Answer: C

Explanation: The question emphasizes firmware storage and electrically erasable.

• RAM: Volatile, temporary storage, main memory

ROM: Read-only, generally not electrically erasable.

• EEPROM: Electrically Erasable Programmable Read-Only Memory, used for BIOS/firmware, flash memory.

Cache: High-speed CPU memory.

## 2. Answer: A, C

Explanation: The data bus carries binary data between components.

• A: Transfers data between memory and CPU

• B: Identifies memory locations → address bus

• C: Carries data during I/O

• D: Virtual memory mapping → memory controller/OS

3. Answer: A, B

Explanation: Utility software maintains/optimizes the system.

. • Antivirus, disk defragmenter = utilities

• Word processor = application software

OS kernel = system software

## 4. Answer: A

Explanation: Bitwise AND rule: 1 AND 1 = 1; otherwise 0

11011010

AND 01101101

= 01001000

5. Answer: B

Explanation: The archive attribute is automatically cleared after a full backup to mark the file as backed up.

6. Answer: B

Explanation: Unauthorized copying of proprietary software violates the Copyright, Designs and Patents Act.

7. Answer: B

Explanation: Data protection principles require data to be processed only for the original stated purpose.

8. Answer: A, C

Explanation:

• BCS: Chartered Institute for IT - CN: 英国特许信息技术学会

CIPD: HR professional body – CN: 人力资源专业机构

• IET: Institution of Engineering and Technology - CN: 工程技术学会

• Royal College of Physicians: medical field – CN: 英国皇家内科医师学院：医学领域

9. Answer: B

Employee contract – CN: 员工合同

Acceptable Use Policy – CN: 可接受使用政策

Health and safety policy – CN: 健康与安全政策

Salary agreement – CN: 薪资协议

Explanation: An Acceptable Use Policy (AUP) defines rules for workplace computers, networks, and software.

10. Answer: B

Membership fee rules – CN: 会员费规则

Code of conduct – CN: 行为准则

Recruitment policy – CN: 招聘政策

Training schedule – CN: 培训日程安排

Explanation: Members of a professional body must follow its code of conduct.

11. Answer: A, C

Explanation: Selection constructs make decisions.

If…then…else

• For loop – This is iteration

Case / Switch

• Do…while – This is iteration

## 12. Answer: C

Explanation: Integer stores whole numbers only.

Real: decimals

Character: single symbol

• Integer

String: text

## 13. Answer: A

Explanation: Internal documentation uses explanatory comments to help developers understand code.

Using short variable names, Reducing line spaces and Removing all functions are not examples of Internal program documentation

## 14. Answer: C

Explanation: The three basic programming constructs are sequence, selection, iteration(loop).

15. Answer: A, B, C

Explanation: Good practice:

Meaningful variable names

• Whitespace for readability

Suitable built-in functions

• Overuse of global variables is poor practice

Other good practices, like using Camel naming style.

1.

## (a) Truth Table

<table><tr><td rowspan=1 colspan=1>A</td><td rowspan=1 colspan=1>B</td><td rowspan=1 colspan=1>C</td><td rowspan=1 colspan=1>A AND B</td><td rowspan=1 colspan=1>A ORC</td><td rowspan=1 colspan=1>NOTA</td><td rowspan=1 colspan=1>NOT (A AND B) OR (NOT B))</td></tr><tr><td rowspan=1 colspan=1>0</td><td rowspan=1 colspan=1>0</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>b</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>0</td></tr><tr><td rowspan=1 colspan=1>0</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>。</td><td rowspan=1 colspan=1>b</td><td rowspan=1 colspan=1>。</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>1</td></tr><tr><td rowspan=1 colspan=1>1</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>。</td><td rowspan=1 colspan=1>b</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>0</td><td rowspan=1 colspan=1>0</td></tr><tr><td rowspan=1 colspan=1>b</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>%</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>1</td></tr><tr><td rowspan=1 colspan=1>1</td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1></td><td rowspan=1 colspan=1>b</td><td rowspan=1 colspan=1>0</td></tr></table>

(b) SRAM & DRAM

Static RAM (SRAM)

➢ Used as cache memory (L1/L2/L3 Cache).

➢ Stores frequently accessed data and instructions.

➢ CPU firstly searches for required data/instructions in cache.

➢ Faster access speed than DRAM and virtual memory.

➢ Improves overall CPU performance.

➢ It is random access memory; all locations have equal access time (not serial access).

➢ Volatile but does not need periodic refreshing.

➢ Always available/accessible with no refreshing downtime.

➢ Made of flip-flops.

➢ More expensive, lower storage density, higher power consumption.

## Dynamic RAM (DRAM)

➢ Used as main primary memory (RAM) in computers.

➢ Provides large storage capacity for operating systems and applications.

➢ Stores user data, programs and running processes.

➢ It is random access memory; all locations have equal access time (not serial access).

➢ Access speed faster than virtual memory, but slower than SRAM.

➢ Requires periodic refreshing to retain data.

➢ Unavailable / cannot be accessed during refresh cycles.

➢ Made of transistor and capacitor.

➢ Cheaper, higher storage density, lower power consumption than SRAM.

➢ Volatile memory; loses data when power is cut off.

## 2.

## (a) Three Buses

## Address Bus

➢ Carries the memory address that the CPU wants to read from.

➢ Carries the memory address that the CPU wants to write to.

➢ Uni-directional (only from CPU to memory/peripherals).

➢ Transmits only addresses, never actual data or instructions.

➢ All lines operate together to specify a single memory location.

## Data Bus

➢ Carries data to be written into memory.

➢ Carries data read out from memory to the CPU.

➢ Bi-directional (data can travel both ways).

➢ Carries any form of data: instructions, calculation results, user data.

➢ All lines work together to transfer a complete unit of data at once.

## Control Bus

➢ Individual lines operate independently.

➢ Each control line has its own specific dedicated function.

➢ Transmits control signals and status signals between CPU, memory and peripherals.

➢ Direction of signal depends on the purpose of each line.

➢ Example control signals: Read, Write, Reset, NMI, Clock.

## (b) Non-Maskable Interrupt (NMI)

➢ NMI is a dedicated control bus line that sends an interrupt signal to the CPU.

➢ It cannot be masked or ignored by the processor.

➢ Used to signal serious / unrecoverable hardware errors that need immediate attention.

➢ Examples: power failure, memory parity error, system hardware fault.

➢ Forces the CPU to pause current tasks and handle critical emergencies immediately.

## 3. Five Main Sections of a Technical Program Manual

## Requirements Specification

• A clear description of what the program must do.

States the aims, purpose and functional requirements of the software.

## Detailed Design

• Contains the top-level design of the solution.

• Top-level design is expanded into at least one further lower level.

Includes a data dictionary.

• Provides clear description of all program functions and processes.

## Code Listing

• Full program code with correct layout, including name, date and description.

Contains internal comments to explain key sections.

• Uses consistent indentation and white space for readability.

• Uses meaningful, appropriately named variables and functions.

Declares all variables with suitable data types.

## Test Strategy

• Describes the testing approach e.g. white-box / glass box testing, back-box testing.

Includes stub testing.

• Identifies functions to be tested on a stand-alone basis.

• Covers performance testing and integration testing.

## Completed Test Log

Records the actual results of all tests.

• Documents any errors found and details of re-testing.

• Includes full test cases and test details.

Records all test data used.

Contains screenshots of test outputs.

4.

## (a) Built-in Functions Examples

➢ Java: String.length(), String.trim(), String.substring(), String.contains();

➢ C++: cin, cout, printf(), abs(), sqrt();

## (b) User-Defined Functions

➢ User-Defined Functions enhance source code structure with modularity, reusability and readability.

➢ Different users have various requirements, using User-Defined functions meet users’ various requirements.

➢ A discrete single operation can be coded inside a function.

➢ Variables and constants can be passed as parameters into a function.

➢ A function can return values back to the main program.

➢ Functions may contain local variables.

➢ Functions must be given an appropriate meaningful name.

## (c) Variable Types

➢ 19.85 → Real / Float

➢ Customer first name → String

## (d) Local vs Global Variables

➢ Global variables have scope across the entire program.

➢ Global variables can be accessed and modified by any function in the program.

➢ Local variables only have scope within the function where it is declared.

➢ Local variables are only accessible inside their own function.

## (e) White-Box Testing

➢ As the developer, you have prior knowledge of how the program works or have experience with similar programs.

➢ Tests internal code structure, logic, and branches.

➢ Validates correctness of algorithms and conditions.

## 5.

## (a) Data Protection Compliance

➢ Process personal information in compliance with the Data Protection Act.

➢ Respond to customer requests regarding the personal data held about them.

➢ Retain personal data only for as long as necessary.

➢ Ensure personal data is kept accurate and up to date.

➢ Make amendments when customers request corrections to their personal data.

➢ Use personal data only for the original purpose for which it was collected.

➢ Do not transfer personal data to countries outside the EEA unless equivalent levels of data security are guaranteed.

➢ Store and hold personal data securely to prevent unauthorized access.

➢ Report any data security breaches immediately.

➢ Respect and uphold customer requests to opt out of direct marketing.

➢ Obtain consent from individuals before collecting and using their personal data.

## CN:

➢ 按照数据保护法的规定处理信息。

➢ 回应客户关于自身个人数据的查询请求。

➢ 个人数据保存时长不得超过实际所需。

➢ 个人数据必须保证准确无误。

➢ 必须按客户要求对个人数据进行更正。

➢ 个人数据仅可用于收集时的既定用途。

➢ 不得将个人数据转移至欧洲经济区（EEA）以外国家，除非能保障同等安全防护标准。

➢ 个人数据必须安全存储保管。

➢ 发生数据安全泄露事件必须进行上报。

➢ 必须尊重并受理客户拒绝直邮营销的申请。

➢ 在收集和使用个人数据前，须征得相关个人的同意。

## (b) Consumer Protection Compliance

➢ Full and clear product and contractual information must be provided to the consumer in advance.

➢ The consumer must be offered a statutory ‘cooling off’ period to cancel the order.

➢ The company must send an official email confirmation of all purchases to the consumer.

➢ All goods supplied must be of satisfactory quality and fit for their intended purpose.

➢ The consumer is entitled to return faulty or unsuitable goods within the allowed period.

➢ The consumer holds exactly the same legal rights as those in a face-to-face retail transaction.

➢ All hidden charges and additional fees must be fully disclosed to the consumer upfront.

## CN：

➢ 必须事先向消费者提供完整且清晰的商品及交易条款信息。

➢ 必须为消费者提供法定冷静期，允许其取消订单。

➢ 企业必须向消费者发送正式的购买邮件确认单。

➢ 所售商品必须质量合格，且符合预定使用用途。

➢ 消费者有权在规定期限内退回有问题或不合适的商品。

➢ 消费者享有与线下当面交易完全同等的法律权益。

➢ 所有隐性收费及额外费用，都必须提前向消费者完整公示。

## 6.

## (a) Benefits of a Professional Computing Body

## Knowledge and best practice

➢ Keeps members fully updated with modern technical developments and current professional industry news.

➢ Provides access to comprehensive online library facilities and digital resources.

➢ Offers professional online advice and guidance to all registered members.

## Provides opportunities for study and career development

➢ BCS provides internationally recognized professional qualifications for computing practitioners.

➢ Supports ongoing learning and provides structured opportunities for Continuing Professional Development (CPD).

➢ Maintains an accessible database of relevant job opportunities within the IT sector.

➢ Delivers training courses and workshops to enhance professional skills and career progression.

## Has an established code of conduct

➢ Sets clear professional standards and ethical guidelines for all members.

➢ Offers professional legal advice relating to IT employment and industry practice.

➢ Provides detailed guidance on professional ethics and acceptable workplace behavior.

➢ Enforces disciplinary procedures for breaches of the professional code of conduct.

## Networking opportunities

➢ Organizes a range of local and national industry events throughout the year.

➢ Hosts specialist technical seminars and professional social events.

➢ Maintains an active online community for members to share ideas and collaborate.

➢ Enables networking with industry professionals, employers and fellow practitioners.

## Professional recognition

➢ Grants membership status as part of a respected chartered professional institution.

➢ Allows access to professional indemnity insurance for workplace protection.

➢ Requires members to work in line with nationally recognized industry standards.

➢ Gives employers confidence in the professional competence and reliability of members.

## CN：

## 知识与行业最佳实践

➢ 让会员及时掌握前沿技术发展以及最新行业专业资讯。

➢ 提供全面的在线图书馆服务与数字学习资源。

➢ 为注册会员提供专业的线上指导与咨询服务。

## 提供学习与职业发展机会

➢ 英国计算机学会（BCS）颁发全球认可的计算机专业资格证书。

➢ 支持持续学习，并为 \*\* 持续专业发展（CPD）\*\* 提供系统化进修机会。

➢ 维护 IT 行业可用的求职岗位信息库。

➢ 开设培训课程与专题研讨会，助力提升专业技能与职业发展。

## 具备完善的职业行为准则

➢ 为全体会员制定清晰的专业从业标准与道德规范。

➢ 提供与 IT 职场及行业实务相关的专业法律建议。

➢ 为职业操守与职场合规行为提供详细指导。

➢ 对违反职业行为准则的行为执行纪律约束流程。

## 人脉交流与行业社交机会

➢ 全年举办各类地方性及全国性行业活动。

➢ 开设专业技术研讨会与行业社交联谊活动。

➢ 运营活跃的线上专业社群，供会员交流想法、开展协作。

➢ 帮助会员结识行业专家、企业雇主及同行从业者。

## 专业资质与行业认可

➢ 授予权威特许专业机构的会员身份资质。

➢ 会员可享受职业责任保险，保障职场从业风险。

➢ 要求会员严格遵循国家公认的行业标准开展工作。

➢ 让雇主充分认可会员的专业能力与职业可靠性。

## (b) Job Role & Body

➢ Systems Analyst — IAP Institute of Analysts and Programmers（分析师与程序员协会）

➢ Programmer — IAP Institute of Analysts and Programmers（分析师与程序员协会）

➢ Software Developer — BASDA British Application Software Developers Association（英国应用软件开发者协会）

➢ Network Engineer — IEEE Institute of Electrical and Electronics Engineers（电气与电子工程师协会）

## 7.

There is no standard model answer provided for this question, as the required content will vary depending entirely on the nature and scope of the problem solved by the candidate.

Candidates are required to elaborate on five distinct documentation points for each of the two project stages respectively, with clear explanation and detailed justification for every point.

8.

## ➢ Hard disk fragmented

The hard drive suffers severe file fragmentation, leading to slow disk read/write speed and system lag.

Remedy: Run a full disk defragmentation to reorganize scattered file clusters and optimize disk access efficiency.

## ➢ Swap file too small

The allocated system swap file size is insufficient, causing insufficient virtual memory and application stuttering or crashes.

Remedy: Manually increase the size of the system swap file to meet memory expansion demands.

## ➢ Swap file fixed size

A fixed-size swap file limits dynamic memory allocation and reduces system flexibility under varying workloads.

Remedy: Reconfigure the swap file to a dynamic managed size to allow automatic adjustment according to system usage.

## ➢ Excessive startup processes

Unnecessary background programs launch automatically on system startup, consuming CPU, memory and prolonging boot time.

Remedy: Disable redundant startup entries to reduce the number of auto-run processes and free up system resources.

## ➢ System performance drop after automatic updates

Recent automatic system updates have introduced compatibility issues, resulting in degraded overall system performance.

Remedy: Roll back the problematic system updates to restore the previous stable system configuration.

## ➢ Outdated antivirus software leading to malware intrusion

The anti-virus program has not been updated regularly, leaving system vulnerabilities exposed and allowing malware infiltration.

Remedy: Enable automatic updates for the antivirus software. If the system is already compromised, perform a full system scan to detect, quarantine and remove infected files completely.

## ➢ Corrupted system files

System crashes, blue screen errors, slow boot and application failure.

Remedy: Use system file checker tools to repair corrupted Windows system files.

## ➢ Slow internet connection affecting system performance

Web pages load slowly, online apps lag, updates fail to download.

Remedy: Restart router, check network bandwidth, reduce connected devices.

## ➢ Too many visual effects enabled

Unnecessary transparent/animation effects consume GPU and memory resources.

Remedy: Disable unnecessary visual effects for better system responsiveness.

## ➢ Overheating CPU / GPU

Excessive thermal throttling, frequent lag, sudden shutdowns or system restart.

Remedy: Clean dust from fans/heatsinks, replace thermal paste, improve ventilation.