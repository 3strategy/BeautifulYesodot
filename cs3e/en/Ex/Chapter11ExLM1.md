---
layout: page
title: "Exam review"
lang: en
translation_of: /cs3e/Ex/Chapter11ExLM1/
---

{: .box-note}
Practice digit algorithms and arrays of objects. Test each helper method before using it in the next part.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

## 1. Digit range

Write `DigitsRange` to subtract the smallest digit of a positive integer from its largest digit. Write a second method to check whether the result equals the number of digits. For 905 the range is 9 and the length is 3.

## 2. Narcissistic numbers

Use `CountDigits` and `Power` to write `IsNarcissistic`. Raise each digit to the number of digits and add the results. The sum must equal the original number, as in `407 = 64 + 0 + 343`. Use the method in `CountNarcArray` to count matches in an integer array.

## 3. Digit products

Write `DigitProduct` to multiply the digits of a positive integer. Use it in `CalculateOzirimSum` to sum the products from 1 through `N`. Test 123 and 105 individually before trying `N = 2025`. When can you stop processing a number early?

## 4. Smart water meters

Create `MeterReading` with integer fields `id`, `currentValue` and `maxThreshold`, plus a Boolean `isFaulty`. Set the first three in the constructor and initialize the flag to false. Write `CheckFault()` to set the flag and return true for negative readings or readings above the threshold. Otherwise return false.

## 5. Analyze the readings

Given an unsorted array of readings, write `CountFaultyIDs` to count flagged meters. Write `GetExtremeFaulty` to return the ID of the meter with the most negative reading. Assume at least one negative reading exists.

## 6. Divisors in a course ID

Use `DigitExists(num, digit)` to write `CheckDivisorAppearance`. Check every positive one-digit divisor of `num`, excluding the number itself. Return true only if each divisor also appears as a digit in `num`.

[11.9. Object topics](/cs3e/en/Objects_09_Links/)
