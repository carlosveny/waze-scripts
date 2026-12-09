// ==UserScript==
// @name          WME Mallorca Manager
// @namespace     https://greasyfork.org/es/scripts/609992-wme-mallorca-manager
// @version       1.0.1
// @description   Script para gestionar carreteras de Mallorca
// @author        carlosveny
// @match         https://beta.waze.com/*editor*
// @match         https://www.waze.com/*editor*
// @exclude       https://www.waze.com/*user/*editor/*
// @icon          data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KCjxzdmcgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgd2lkdGg9IjEwODAiIGhlaWdodD0iMTA4MCIgdmlld0JveD0iMCAtMTgwIDEwODAgMTA4MCI+Cgo8cmVjdCBoZWlnaHQ9IjcyMCIgd2lkdGg9IjEwODAiIGZpbGw9IiNmY2RkMDkiLz4KPGcgZmlsbD0iI2RhMTIxYSI+Cgo8cmVjdCB3aWR0aD0iMTA4MCIgaGVpZ2h0PSI4MCIgeT0iODAiLz4KCjxyZWN0IHdpZHRoPSIxMDgwIiBoZWlnaHQ9IjgwIiB5PSIyNDAiLz4KCjxyZWN0IHdpZHRoPSIxMDgwIiBoZWlnaHQ9IjgwIiB5PSI0MDAiLz4KCjxyZWN0IHdpZHRoPSIxMDgwIiBoZWlnaHQ9IjgwIiB5PSI1NjAiLz4KCjwvZz4KPHJlY3QgaGVpZ2h0PSIzNjAiIHdpZHRoPSI1NDAiIGZpbGw9IiM0MDEwNGMiLz4KCjxnIGZpbGw9IiNmZmYiIHN0cm9rZT0iIzQwMTA0YyIgc3Ryb2tlLXdpZHRoPSIxLjQ0Ij4KCjxyZWN0IGhlaWdodD0iMTcyLjMzIiB3aWR0aD0iNDAuMjM2IiB5PSI4OC40MDQiIHg9IjI0OS44OCIvPgoKPHBhdGggZD0ibTI0Ny4yOSw4My4yNzUsNDUuNDM3LDAtMi45NjUsNC43OTY1LTM5LjY2OCwwLTIuODAzLTQuNzk2NXoiLz4KCjxwYXRoIGQ9Im0yNTMuMzQsNzUuMDM2LTYuNTU2MSwwLDAsOC42NjU3LDQ2LjQ3OCwwLDAtOC42NjU3LTYuNTU2MSwwLDAsMy43MDAzLTYuMTI2OCwwLDAtMy43MDAzLTcuNDkyNywwLDAsMy43MDAzLTYuMTI2OCwwLDAtMy43MDAzLTcuNDkyNywwLDAsMy43MDAzLTYuMTI2OCwwLDAtMy43MDAzeiIvPgoKPGcgaWQ9ImhhbGYiPgoKPGc+Cgo8cmVjdCBoZWlnaHQ9IjEwMyIgd2lkdGg9IjQwLjI4NSIgeT0iMTU3Ljc2IiB4PSI0OC4yMTciLz4KCjxyZWN0IGhlaWdodD0iMTQ3LjIyIiB3aWR0aD0iNDAuMjM2IiB5PSIxMTMuNTIiIHg9Ijg4LjYwOCIvPgoKPHJlY3QgaGVpZ2h0PSIxMDMiIHdpZHRoPSI0MC4yODUiIHk9IjE1Ny43NiIgeD0iMjA5LjU5Ii8+Cgo8cmVjdCBoZWlnaHQ9IjEwMyIgd2lkdGg9IjQwLjI4NSIgeT0iMTU3Ljc2IiB4PSIxMjguOTUiLz4KCjxyZWN0IGhlaWdodD0iMTQ3LjIyIiB3aWR0aD0iNDAuMjM2IiB5PSIxMTMuNTIiIHg9IjE2OS4yOCIvPgoKPHBhdGggZD0ibTQzLjU1MiwxNTMuNDgsNDUuMDAzLDAsMCw0LjA2NDYtNDAuNjY0LDAtNC4zMzkzLTQuMDY0NnoiLz4KCjxwYXRoIGQ9Im00OC42MzMsMTQ0Ljk0LTYuNTU2MSwwLDAsOC42NjU3LDQ2LjQ3OCwwLDAtOC42NjU3LTYuNTU2MSwwLDAsMy43MDAzLTYuMTI2OCwwLDAtMy43MDAzLTcuNDkyNywwLDAsMy43MDAzLTYuMTI2OCwwLDAtMy43MDAzLTcuNDkyNywwLDAsMy43MDAzLTYuMTI2OCwwLDAtMy43MDAzeiIvPgoKPHBhdGggZD0ibTg2LjAxOCwxMDguNjksNDUuNDM3LDAtMi45NjUsNC43OTY1LTM5LjY2OCwwLTIuODAzMS00Ljc5NjV6Ii8+Cgo8cGF0aCBkPSJtOTIuMDY0LDEwMC40NS02LjU1NjEsMCwwLDguNjY1OCw0Ni40NzgsMCwwLTguNjY1OC02LjU1NjEsMCwwLDMuNzAwMy02LjEyNjgsMCwwLTMuNzAwMy03LjQ5MjcsMCwwLDMuNzAwMy02LjEyNjgsMCwwLTMuNzAwMy03LjQ5MjcsMCwwLDMuNzAwMy02LjEyNjgsMCwwLTMuNzAwM3oiLz4KCjxwYXRoIGQ9Im0yMDkuNTQsMTUxLjQ5LDAsNi44OTA1LDQwLjM5LDAsMC02Ljg5MDUtNDAuMzksMHoiLz4KCjxwYXRoIGQ9Im0yMTUuMjQsMTQ0Ljk0LTUuNjk3NCwwLDAsOC42NjU3LDQwLjM5LDAsMC04LjY2NTctNS42OTc0LDAsMCwzLjcwMDMtNS4zMjQzLDAsMC0zLjcwMDMtNi41MTEzLDAsMCwzLjcwMDMtNS4zMjQ0LDAsMC0zLjcwMDMtNi41MTEzLDAsMCwzLjcwMDMtNS4zMjQzLDAsMC0zLjcwMDN6Ii8+Cgo8cGF0aCBkPSJtMTI4LjksMTUxLjQ5LDAsNi44OTA1LDQwLjM5LDAsMC02Ljg5MDUtNDAuMzksMHoiLz4KCjxwYXRoIGQ9Im0xMzQuNTksMTQ0Ljk0LTUuNjk3NCwwLDAsOC42NjU3LDQwLjM5LDAsMC04LjY2NTctNS42OTc0LDAsMCwzLjcwMDMtNS4zMjQzLDAsMC0zLjcwMDMtNi41MTEzLDAsMCwzLjcwMDMtNS4zMjQ0LDAsMC0zLjcwMDMtNi41MTEzLDAsMCwzLjcwMDMtNS4zMjQzLDAsMC0zLjcwMDN6Ii8+Cgo8cGF0aCBkPSJtMTY2LjY5LDEwOC42OSw0NS40MzcsMC0yLjk2NSw0Ljc5NjUtMzkuNjY4LDAtMi44MDMtNC43OTY1eiIvPgoKPHBhdGggZD0ibTE3Mi43MywxMDAuNDUtNi41NTYxLDAsMCw4LjY2NTgsNDYuNDc4LDAsMC04LjY2NTgtNi41NTYxLDAsMCwzLjcwMDMtNi4xMjY4LDAsMC0zLjcwMDMtNy40OTI2LDAsMCwzLjcwMDMtNi4xMjY4LDAsMC0zLjcwMDMtNy40OTI3LDAsMCwzLjcwMDMtNi4xMjY4LDAsMC0zLjcwMDN6Ii8+Cgo8L2c+Cgo8ZyBmaWxsPSJub25lIj4KCjxwYXRoIGQ9Im00OC4zOTQsMjE2LjYsMjIxLjYxLDAsMCwxNC43MjQtMjIxLjYxLDAiLz4KCjxwYXRoIGQ9Im00OC4zOTQsMjAxLjg4LDIyMS42MS0wLjEzMzQ2LDAtMTQuMzYxLTIyMS42MS0wLjIyOTYiLz4KCjxwYXRoIGQ9Im02OC4zNiwxNzIuODYsMCwxMy45OThtMC4wMDAwMDEsMTUuMjMzLDAsMTQuMzI1bTAsMTUuMDQ0LDAsMTQuNDA3Ii8+Cgo8cGF0aCBkPSJtNDguMzk0LDI0Ni4xMiwyMjEuNjEsMCIvPgoKPHBhdGggZD0ibTEwOC43MywxMTMuMzksMCwxMy45OThtMCwxMTkuMTYsMCwxMy45OThtMC00My44NCwwLDEzLjk5OG0wLTg3LjQ3NSwwLDU4LjM4NSIvPgoKPHBhdGggZD0ibTIyOS43NCwxNTguODgsMCw0My4wNjdtMCwxNS4xOTQsMCwxNC4zMjUiLz4KCjxwYXRoIGQ9Im0xNDkuMDksMTU4Ljg4LDAsNDMuMDY3bTAsMTUuMTk0LDAsMTQuMzI1Ii8+Cgo8cGF0aCBkPSJtMTU1LjgyLDE3Mi42MiwwLDEzLjk5OG0tMTMuNDYzLTEzLjk5OCwwLDEzLjk5OG05NC4xMDgtMTMuOTk4LDAsMTMuOTk4bS0xMy40NjMtMTMuOTk4LDAsMTMuOTk4Ii8+Cgo8cGF0aCBkPSJtMTY5LjQzLDE1Ny41OSwzOS45MzIsMG0tMTIwLjYsMCwzOS45MzIsMCIvPgoKPHBhdGggZD0ibTE4OS4zOSwxMTMuMzksMCwxMy45OThtMCwxMTkuMTYsMCwxMy45OThtMC00My44NCwwLDEzLjk5OG0wLTg3LjQ3NSwwLDU4LjM4NSIvPgoKPHBhdGggZD0ibTE2OS40MywxNDIuNjIsMzkuOTMyLDBtLTEyMC42LDAsMzkuOTMyLDAiLz4KCjxwYXRoIGQ9Im0xNjkuNDMsMTI3Ljc0LDM5LjkzMiwwbS0xMjAuNiwwLDM5LjkzMiwwIi8+Cgo8cGF0aCBkPSJtMjUwLjAzLDE1Ny41OSwxOS45NjYtMC4wMTA1LDAsMTQuODY3LTIyMS42MS0wLjAxMDYiLz4KCjxwYXRoIGQ9Im0yNTAuMDMsMTI3Ljc0LDE5Ljk2Ni0wLjA3NDksMCwxNS4xMDYtMTkuOTY2LTAuMTUxNTciLz4KCjxwYXRoIGQ9Im0yNTAuMDMsOTUuNTMxLDE5Ljk2NiwwLjMyMTYxLDAsMTUuNTAzLTE5Ljk2Ni0wLjE1MTU2Ii8+Cgo8L2c+Cgo8ZyBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KCjxwYXRoIGQ9Im0xMDMuMjMsMTY1LjQzLTQuOTA4MS0yLjA3M2MxLjczMjUtNS4xNjY1LDQuNTI0Mi05LjYyMzgsMTAuNDA1LTExLjUwNXY2LjQyNjIiLz4KCjxwYXRoIGQ9Im0xMDMuODIsMTYxLjM5LTMuNDM1Ny0yLjM4MzkiLz4KCjxwYXRoIGQ9Im0xMDYuMDgsMTU4LjE3LTIuMDYxNC0zLjMxNjciLz4KCjxwYXRoIGQ9Im0xMTQuMjIsMTY1LjQzLDQuOTA4MS0yLjA3M2MtMS43MzI1LTUuMTY2NS00LjUyNDItOS42MjM4LTEwLjQwNS0xMS41MDV2Ni40MjYyIi8+Cgo8cGF0aCBkPSJtMTEzLjYzLDE2MS4zOSwzLjQzNTctMi4zODM5Ii8+Cgo8cGF0aCBkPSJtMTExLjM4LDE1OC4xNywyLjA2MTQtMy4zMTY3Ii8+Cgo8cGF0aCBkPSJtMjIyLjgsMjM4LjkzLTYuMTk2My0yLjYxN2MyLjE4NzItNi41MjI1LDUuNzExNi0xMi4xNSwxMy4xMzYtMTQuNTI1djguMTEyOSIvPgoKPHBhdGggZD0ibTIyMy41NCwyMzMuODMtNC4zMzc0LTMuMDA5NiIvPgoKPHBhdGggZD0ibTIyNi4zOSwyMjkuNzctMi42MDI0LTQuMTg3MyIvPgoKPHBhdGggZD0ibTIzNi42OCwyMzguOTMsNi4xOTYzLTIuNjE3Yy0yLjE4NzItNi41MjI1LTUuNzExNi0xMi4xNS0xMy4xMzYtMTQuNTI1djguMTEyOSIvPgoKPHBhdGggZD0ibTIzNS45MywyMzMuODMsNC4zMzc0LTMuMDA5NiIvPgoKPHBhdGggZD0ibTIzMy4wOCwyMjkuNzcsMi42MDI0LTQuMTg3MyIvPgoKPHBhdGggZD0ibTE0Mi4xNSwyMzguOTMtNi4xOTYzLTIuNjE3YzIuMTg3Mi02LjUyMjUsNS43MTE2LTEyLjE1LDEzLjEzNi0xNC41MjV2OC4xMTI5Ii8+Cgo8cGF0aCBkPSJtMTQyLjksMjMzLjgzLTQuMzM3NC0zLjAwOTYiLz4KCjxwYXRoIGQ9Im0xNDUuNzUsMjI5Ljc3LTIuNjAyNC00LjE4NzMiLz4KCjxwYXRoIGQ9Im0xNTYuMDMsMjM4LjkzLDYuMTk2My0yLjYxN2MtMi4xODcyLTYuNTIyNS01LjcxMTYtMTIuMTUtMTMuMTM2LTE0LjUyNXY4LjExMjkiLz4KCjxwYXRoIGQ9Im0xNTUuMjksMjMzLjgzLDQuMzM3NC0zLjAwOTYiLz4KCjxwYXRoIGQ9Im0xNTIuNDQsMjI5Ljc3LDIuNjAyNC00LjE4NzMiLz4KCjxwYXRoIGQ9Im0xODMuOSwxNjUuNDMtNC45MDgxLTIuMDczYzEuNzMyNS01LjE2NjUsNC41MjQyLTkuNjIzOCwxMC40MDUtMTEuNTA1djYuNDI2MiIvPgoKPHBhdGggZD0ibTE4NC40OSwxNjEuMzktMy40MzU3LTIuMzgzOSIvPgoKPHBhdGggZD0ibTE4Ni43NCwxNTguMTctMi4wNjE0LTMuMzE2NyIvPgoKPHBhdGggZD0ibTE5NC44OSwxNjUuNDMsNC45MDgxLTIuMDczYy0xLjczMjUtNS4xNjY1LTQuNTI0Mi05LjYyMzgtMTAuNDA1LTExLjUwNXY2LjQyNjIiLz4KCjxwYXRoIGQ9Im0xOTQuMywxNjEuMzksMy40MzU3LTIuMzgzOSIvPgoKPHBhdGggZD0ibTE5Mi4wNCwxNTguMTcsMi4wNjE0LTMuMzE2NyIvPgoKPHBhdGggZD0ibTI1Ni4wNCwxMzQuMDQtNC4wMDU1LTIuMDM1OGMxLjQxMzktNS4wNzM4LDMuNjkyMi05LjQ1MTIsOC40OTE3LTExLjI5OXY2LjMxMDkiLz4KCjxwYXRoIGQ9Im0yNTYuNTIsMTMwLjA3LTIuODAzOS0yLjM0MTIiLz4KCjxwYXRoIGQ9Im0yNTguMzcsMTI2LjkxLTEuNjgyMy0zLjI1NzMiLz4KCjxwYXRoIGQ9Im0yNjUuMDIsMTM0LjA0LDQuMDA1NS0yLjAzNThjLTEuNDEzOS01LjA3MzgtMy42OTIyLTkuNDUxMi04LjQ5MTctMTEuMjk5djYuMzEwOSIvPgoKPHBhdGggZD0ibTI2NC41MywxMzAuMDcsMi44MDM5LTIuMzQxMiIvPgoKPHBhdGggZD0ibTI2Mi42OSwxMjYuOTEsMS42ODIzLTMuMjU3MyIvPgoKPHBhdGggZD0ibTI2Mi4wOSwyMjAuMjctNy4wNjI1LTMuMjAxOWMyLjQ5My03Ljk4MDEsNi41MTAxLTE0Ljg2NSwxNC45NzItMTcuNzcxdjkuOTI1OSIvPgoKPHBhdGggZD0iTTI2Mi45NCwyMTQuMDIsMjU3Ljk5LDIxMC4zNCIvPgoKPHBhdGggZD0ibTI2Ni4xOSwyMDkuMDYtMi45NjYyLTUuMTIzIi8+Cgo8L2c+Cgo8ZyBmaWxsPSIjNDAxMDRjIj4KCjxwYXRoIGQ9Im0xMDguNjksMTU3LjAzYy0zLjMwMTEsMC4zMjM2Mi01LjI0MzEsMy4yNjIxLTYuMTg3OCw4LjA3NTR2MjAuNjQ2aDEyLjM3NnYtMjAuNjQ2Yy0wLjk0NDc1LTQuODEzMy0yLjg4NjctNy43NTE4LTYuMTg3OC04LjA3NTR6Ii8+Cgo8cGF0aCBkPSJtMjI5LjY5LDIyOC4zNGMtNC4xNjc1LDAuNDA4NTQtNi42MTkyLDQuMTE4My03LjgxMiwxMC4xOTV2MjIuMjhoMTUuNjI0di0yMi4yOGMtMS4xOTI3LTYuMDc2Ny0zLjY0NDQtOS43ODY1LTcuODEyLTEwLjE5NXoiLz4KCjxwYXRoIGQ9Im0xNDkuMDQsMjI4LjM0Yy00LjE2NzUsMC40MDg1NC02LjYxOTIsNC4xMTgzLTcuODEyLDEwLjE5NXYyMi4yOGgxNS42MjR2LTIyLjI4Yy0xLjE5MjctNi4wNzY3LTMuNjQ0NC05Ljc4NjUtNy44MTItMTAuMTk1eiIvPgoKPHBhdGggZD0ibTE4OS4zNSwxNTcuMDNjLTMuMzAxMSwwLjMyMzYyLTUuMjQzMSwzLjI2MjEtNi4xODc4LDguMDc1NHYyMC42NDZoMTIuMzc2di0yMC42NDZjLTAuOTQ0NzUtNC44MTMzLTIuODg2Ny03Ljc1MTgtNi4xODc4LTguMDc1NHoiLz4KCjxwYXRoIGQ9Im0yNjAuNSwxMjUuNzljLTIuNjk0LDAuMzE3OC00LjI3ODksMy4yMDM2LTUuMDQ5OSw3LjkzMDZ2MTEuNDdoMTAuMXYtMTEuNDdjLTAuNzcxMDEtNC43MjctMi4zNTU5LTcuNjEyOC01LjA0OTktNy45MzA2eiIvPgoKPHBhdGggZD0ibTI2OS45NCwyMDcuM2MtNC43NTAxLDAuNDk5ODUtNy41NDQ2LDUuMDM4Ni04LjkwNCwxMi40NzN2NDEuMDEzaDE3LjgwOHoiLz4KCjwvZz4KCjwvZz4KPHVzZSB4bGluazpocmVmPSIjaGFsZiIgdHJhbnNmb3JtPSJtYXRyaXgoLTEsMCwwLDEsNTQwLDApIi8+CjwvZz4KCjwvc3ZnPg==
// @grant         GM_xmlhttpRequest
// @grant         unsafeWindow
// @copyright     carlosveny - 2026
// @license       Copyright carlosveny
// @downloadURL   https://update.greasyfork.org/scripts/609992/WME%20Mallorca%20Manager.user.js
// @updateURL     https://update.greasyfork.org/scripts/609992/WME%20Mallorca%20Manager.meta.js
// ==/UserScript==

// Example URL: https://www.waze.com/row-Descartes/app/Features?bbox=2.301636,39.251398,3.489532,39.970806&language=es&v=2&apiV2=true&roadTypes=1,2,3,4,5,6,7,8,9,10,15,16,17,18,19,20,22

// ----------------------------------------------------
// GLOBAL VARIABLES / MAIN THREAD
// ----------------------------------------------------
const BBOX_SIMPLE = [2.301636, 39.251398, 3.489532, 39.970806];
const BBOXES_FULL = [
  [2.982886567431, 39.229458729362, 3.082420475504, 39.323115574085],
  [3.082420475504, 39.229458729362, 3.181954383576, 39.323115574085],

  [2.684284843214, 39.323115574085, 2.783818751286, 39.416772418808],
  [2.783818751286, 39.323115574085, 2.883352659359, 39.416772418808],
  [2.883352659359, 39.323115574085, 2.982886567431, 39.416772418808],
  [2.982886567431, 39.323115574085, 3.082420475504, 39.416772418808],
  [3.082420475504, 39.323115574085, 3.181954383576, 39.416772418808],
  [3.181954383576, 39.323115574085, 3.281488291649, 39.416772418808],

  [2.385683118997, 39.416772418808, 2.485217027069, 39.510429263531],
  [2.485217027069, 39.416772418808, 2.584750935142, 39.510429263531],
  [2.684284843214, 39.416772418808, 2.783818751286, 39.510429263531],
  [2.783818751286, 39.416772418808, 2.883352659359, 39.510429263531],
  [2.883352659359, 39.416772418808, 2.982886567431, 39.510429263531],
  [2.982886567431, 39.416772418808, 3.082420475504, 39.510429263531],
  [3.082420475504, 39.416772418808, 3.181954383576, 39.510429263531],
  [3.181954383576, 39.416772418808, 3.281488291649, 39.510429263531],
  [3.281488291649, 39.416772418808, 3.381022199721, 39.510429263531],

  [2.286149210924, 39.510429263531, 2.385683118997, 39.604086108255],
  [2.385683118997, 39.510429263531, 2.485217027069, 39.604086108255],
  [2.485217027069, 39.510429263531, 2.584750935142, 39.604086108255],
  [2.584750935142, 39.510429263531, 2.684284843214, 39.604086108255],
  [2.684284843214, 39.510429263531, 2.783818751286, 39.604086108255],
  [2.783818751286, 39.510429263531, 2.883352659359, 39.604086108255],
  [2.883352659359, 39.510429263531, 2.982886567431, 39.604086108255],
  [2.982886567431, 39.510429263531, 3.082420475504, 39.604086108255],
  [3.082420475504, 39.510429263531, 3.181954383576, 39.604086108255],
  [3.181954383576, 39.510429263531, 3.281488291649, 39.604086108255],
  [3.281488291649, 39.510429263531, 3.381022199721, 39.604086108255],
  [3.381022199721, 39.510429263531, 3.480556107794, 39.604086108255],

  [2.286149210924, 39.604086108255, 2.385683118997, 39.697742952978],
  [2.385683118997, 39.604086108255, 2.485217027069, 39.697742952978],
  [2.485217027069, 39.604086108255, 2.584750935142, 39.697742952978],
  [2.584750935142, 39.604086108255, 2.684284843214, 39.697742952978],
  [2.684284843214, 39.604086108255, 2.783818751286, 39.697742952978],
  [2.783818751286, 39.604086108255, 2.883352659359, 39.697742952978],
  [2.883352659359, 39.604086108255, 2.982886567431, 39.697742952978],
  [2.982886567431, 39.604086108255, 3.082420475504, 39.697742952978],
  [3.082420475504, 39.604086108255, 3.181954383576, 39.697742952978],
  [3.181954383576, 39.604086108255, 3.281488291649, 39.697742952978],
  [3.281488291649, 39.604086108255, 3.381022199721, 39.697742952978],
  [3.381022199721, 39.604086108255, 3.480556107794, 39.697742952978],

  [2.485217027069, 39.697742952978, 2.584750935142, 39.791399797701],
  [2.584750935142, 39.697742952978, 2.684284843214, 39.791399797701],
  [2.684284843214, 39.697742952978, 2.783818751286, 39.791399797701],
  [2.783818751286, 39.697742952978, 2.883352659359, 39.791399797701],
  [2.883352659359, 39.697742952978, 2.982886567431, 39.791399797701],
  [2.982886567431, 39.697742952978, 3.082420475504, 39.791399797701],
  [3.082420475504, 39.697742952978, 3.181954383576, 39.791399797701],
  [3.181954383576, 39.697742952978, 3.281488291649, 39.791399797701],
  [3.281488291649, 39.697742952978, 3.381022199721, 39.791399797701],
  [3.381022199721, 39.697742952978, 3.480556107794, 39.791399797701],

  [2.684284843214, 39.791399797701, 2.783818751286, 39.885056642425],
  [2.783818751286, 39.791399797701, 2.883352659359, 39.885056642425],
  [2.883352659359, 39.791399797701, 2.982886567431, 39.885056642425],
  [2.982886567431, 39.791399797701, 3.082420475504, 39.885056642425],
  [3.082420475504, 39.791399797701, 3.181954383576, 39.885056642425],
  [3.181954383576, 39.791399797701, 3.281488291649, 39.885056642425],

  [2.883352659359, 39.885056642425, 2.982886567431, 39.978713487148],
  [2.982886567431, 39.885056642425, 3.082420475504, 39.978713487148],
  [3.082420475504, 39.885056642425, 3.181954383576, 39.978713487148],
  [3.181954383576, 39.885056642425, 3.281488291649, 39.978713487148],
];
const ROAD_TYPES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 16, 17, 18, 19, 20, 22];
const ID_ANALIZE1 = 'wme_mallorca_manager_analize1';
const ID_ANALIZE2 = 'wme_mallorca_manager_analize2';
const ID_RESULT_CONTAINER = 'wme_mallorca_manager_container';
const CLASS_TABLE = 'wme_mallorca_manager_table';
const URL_SHIELD = 'https://renderer-row.waze.com/renderer/v1/signs';
let REQUESTS_COMPLETED = 0;
let STREETS = [];
let CITIES = [];
let SEGMENTS = [];
let NODES = [];
let SDK;
unsafeWindow.SDK_INITIALIZED.then(bootstrap);

// ----------------------------------------------------
// MAIN FUNCTIONS
// ----------------------------------------------------

function bootstrap() {
  SDK = getWmeSdk({
    scriptId: 'wme-mallorca-manager',
    scriptName: 'WME Mallorca Manager',
    mode: 'async',
  });
  SDK.Events.once({ eventName: 'wme-ready' }).then(checkWazeReady);
}

async function init() {
  console.log(`WME Mallorca Manager: Initialized v${GM_info.script.version}`);
  loadCSS();
  await createTab();
}

function loadSimpleData() {
  STREETS = [];
  document.getElementById(ID_RESULT_CONTAINER).innerHTML = '';
  triggerSpinner(true, ID_ANALIZE1);
  makeRequest(BBOX_SIMPLE, false);
}

async function loadFullData() {
  STREETS = [];
  document.getElementById(ID_RESULT_CONTAINER).innerHTML = '';
  REQUESTS_COMPLETED = 0;
  triggerSpinner(true, ID_ANALIZE2);
  document.getElementById(ID_ANALIZE2).innerText = `(${REQUESTS_COMPLETED + 1}/${BBOXES_FULL.length})`;
  for (const bbox of BBOXES_FULL) {
    makeRequest(bbox, true);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
}

function makeRequest(bbox, fullAnalysis) {
  const origin = unsafeWindow.location.origin;
  GM_xmlhttpRequest({
    url: `${origin}/row-Descartes/app/Features?bbox=${bbox.join(',')}&roadTypes=${ROAD_TYPES.join(',')}&language=es&v=2&apiV2=true`,
    method: 'GET',
    onload: function (response) {
      REQUESTS_COMPLETED++;
      const data = JSON.parse(response.responseText);
      if (fullAnalysis) {
        document.getElementById(ID_ANALIZE2).innerText = `(${REQUESTS_COMPLETED + 1}/${BBOXES_FULL.length})`;
        saveAndFilterData(data);
        if (REQUESTS_COMPLETED === BBOXES_FULL.length) {
          triggerSpinner(false, ID_ANALIZE2);
          analyzeStreets();
        }
      } else {
        saveAndFilterData(data);
        triggerSpinner(false, ID_ANALIZE1);
        analyzeStreets();
      }
    },
  });
}

function saveAndFilterData(data) {
  const streets =
    data?.streets?.objects?.filter(
      street => street.signText && street.signType && !STREETS.some(st => st.id === street.id),
    ) || [];
  STREETS.push(...streets);

  const cities = data?.cities?.objects?.filter(city => !CITIES.some(ct => ct.id === city.id)) || [];
  CITIES.push(...cities);

  const segments =
    data?.segments?.objects?.filter(
      segment =>
        STREETS.some(st => segment.primaryStreetID === st.id || segment.streetIDs?.includes(st.id)) &&
        !SEGMENTS.some(sg => sg.id === segment.id),
    ) || [];
  SEGMENTS.push(...segments);

  NODES = getNodesWithRoadShields(data, NODES);
}

function analyzeStreets() {
  const streets = STREETS.filter(street => street.signText && street.signType).toSorted((a, b) =>
    a.name.localeCompare(b.name, 'es', { numeric: true }),
  );
  const nodes = NODES.map(node => ({
    ...node,
    roadShields: node.roadShields.filter(
      shield => !streets.some(st => st.signText.trim() === shield.text.trim() && st.signType === shield.type),
    ),
  })).filter(node => node.roadShields.length > 0);

  const resultContainer = document.getElementById(ID_RESULT_CONTAINER);
  resultContainer.appendChild(
    generateTableAccordion(getTableStreets(streets), `Carreteras con placa (${streets.length})`),
  );
  resultContainer.appendChild(
    generateTableAccordion(getTableNodes(nodes), `Nodos con placas inválidas (${nodes.length})`),
  );
}

// ----------------------------------------------------
// HTML FUNCTIONS
// ----------------------------------------------------

async function createTab() {
  const { tabLabel, tabPane } = await SDK.Sidebar.registerScriptTab();

  tabLabel.innerHTML = `<svg style="height:1rem; margin-top: 0.4rem" width="18px" height="18px" viewBox="0 -180 1080 1080" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><rect height="720" width="1080" fill="#fcdd09"/><g fill="#da121a"><rect width="1080" height="80" y="80"/><rect width="1080" height="80" y="240"/><rect width="1080" height="80" y="400"/><rect width="1080" height="80" y="560"/></g><rect height="360" width="540" fill="#40104c"/><g fill="#fff" stroke="#40104c" stroke-width="1.44"><rect height="172.33" width="40.236" y="88.404" x="249.88"/><path d="m247.29,83.275,45.437,0-2.965,4.7965-39.668,0-2.803-4.7965z"/><path d="m253.34,75.036-6.5561,0,0,8.6657,46.478,0,0-8.6657-6.5561,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003z"/><g id="half"><g><rect height="103" width="40.285" y="157.76" x="48.217"/><rect height="147.22" width="40.236" y="113.52" x="88.608"/><rect height="103" width="40.285" y="157.76" x="209.59"/><rect height="103" width="40.285" y="157.76" x="128.95"/><rect height="147.22" width="40.236" y="113.52" x="169.28"/><path d="m43.552,153.48,45.003,0,0,4.0646-40.664,0-4.3393-4.0646z"/><path d="m48.633,144.94-6.5561,0,0,8.6657,46.478,0,0-8.6657-6.5561,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003z"/><path d="m86.018,108.69,45.437,0-2.965,4.7965-39.668,0-2.8031-4.7965z"/><path d="m92.064,100.45-6.5561,0,0,8.6658,46.478,0,0-8.6658-6.5561,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003z"/><path d="m209.54,151.49,0,6.8905,40.39,0,0-6.8905-40.39,0z"/><path d="m215.24,144.94-5.6974,0,0,8.6657,40.39,0,0-8.6657-5.6974,0,0,3.7003-5.3243,0,0-3.7003-6.5113,0,0,3.7003-5.3244,0,0-3.7003-6.5113,0,0,3.7003-5.3243,0,0-3.7003z"/><path d="m128.9,151.49,0,6.8905,40.39,0,0-6.8905-40.39,0z"/><path d="m134.59,144.94-5.6974,0,0,8.6657,40.39,0,0-8.6657-5.6974,0,0,3.7003-5.3243,0,0-3.7003-6.5113,0,0,3.7003-5.3244,0,0-3.7003-6.5113,0,0,3.7003-5.3243,0,0-3.7003z"/><path d="m166.69,108.69,45.437,0-2.965,4.7965-39.668,0-2.803-4.7965z"/><path d="m172.73,100.45-6.5561,0,0,8.6658,46.478,0,0-8.6658-6.5561,0,0,3.7003-6.1268,0,0-3.7003-7.4926,0,0,3.7003-6.1268,0,0-3.7003-7.4927,0,0,3.7003-6.1268,0,0-3.7003z"/></g><g fill="none"><path d="m48.394,216.6,221.61,0,0,14.724-221.61,0"/><path d="m48.394,201.88,221.61-0.13346,0-14.361-221.61-0.2296"/><path d="m68.36,172.86,0,13.998m0.000001,15.233,0,14.325m0,15.044,0,14.407"/><path d="m48.394,246.12,221.61,0"/><path d="m108.73,113.39,0,13.998m0,119.16,0,13.998m0-43.84,0,13.998m0-87.475,0,58.385"/><path d="m229.74,158.88,0,43.067m0,15.194,0,14.325"/><path d="m149.09,158.88,0,43.067m0,15.194,0,14.325"/><path d="m155.82,172.62,0,13.998m-13.463-13.998,0,13.998m94.108-13.998,0,13.998m-13.463-13.998,0,13.998"/><path d="m169.43,157.59,39.932,0m-120.6,0,39.932,0"/><path d="m189.39,113.39,0,13.998m0,119.16,0,13.998m0-43.84,0,13.998m0-87.475,0,58.385"/><path d="m169.43,142.62,39.932,0m-120.6,0,39.932,0"/><path d="m169.43,127.74,39.932,0m-120.6,0,39.932,0"/><path d="m250.03,157.59,19.966-0.0105,0,14.867-221.61-0.0106"/><path d="m250.03,127.74,19.966-0.0749,0,15.106-19.966-0.15157"/><path d="m250.03,95.531,19.966,0.32161,0,15.503-19.966-0.15156"/></g><g stroke-linejoin="round"><path d="m103.23,165.43-4.9081-2.073c1.7325-5.1665,4.5242-9.6238,10.405-11.505v6.4262"/><path d="m103.82,161.39-3.4357-2.3839"/><path d="m106.08,158.17-2.0614-3.3167"/><path d="m114.22,165.43,4.9081-2.073c-1.7325-5.1665-4.5242-9.6238-10.405-11.505v6.4262"/><path d="m113.63,161.39,3.4357-2.3839"/><path d="m111.38,158.17,2.0614-3.3167"/><path d="m222.8,238.93-6.1963-2.617c2.1872-6.5225,5.7116-12.15,13.136-14.525v8.1129"/><path d="m223.54,233.83-4.3374-3.0096"/><path d="m226.39,229.77-2.6024-4.1873"/><path d="m236.68,238.93,6.1963-2.617c-2.1872-6.5225-5.7116-12.15-13.136-14.525v8.1129"/><path d="m235.93,233.83,4.3374-3.0096"/><path d="m233.08,229.77,2.6024-4.1873"/><path d="m142.15,238.93-6.1963-2.617c2.1872-6.5225,5.7116-12.15,13.136-14.525v8.1129"/><path d="m142.9,233.83-4.3374-3.0096"/><path d="m145.75,229.77-2.6024-4.1873"/><path d="m156.03,238.93,6.1963-2.617c-2.1872-6.5225-5.7116-12.15-13.136-14.525v8.1129"/><path d="m155.29,233.83,4.3374-3.0096"/><path d="m152.44,229.77,2.6024-4.1873"/><path d="m183.9,165.43-4.9081-2.073c1.7325-5.1665,4.5242-9.6238,10.405-11.505v6.4262"/><path d="m184.49,161.39-3.4357-2.3839"/><path d="m186.74,158.17-2.0614-3.3167"/><path d="m194.89,165.43,4.9081-2.073c-1.7325-5.1665-4.5242-9.6238-10.405-11.505v6.4262"/><path d="m194.3,161.39,3.4357-2.3839"/><path d="m192.04,158.17,2.0614-3.3167"/><path d="m256.04,134.04-4.0055-2.0358c1.4139-5.0738,3.6922-9.4512,8.4917-11.299v6.3109"/><path d="m256.52,130.07-2.8039-2.3412"/><path d="m258.37,126.91-1.6823-3.2573"/><path d="m265.02,134.04,4.0055-2.0358c-1.4139-5.0738-3.6922-9.4512-8.4917-11.299v6.3109"/><path d="m264.53,130.07,2.8039-2.3412"/><path d="m262.69,126.91,1.6823-3.2573"/><path d="m262.09,220.27-7.0625-3.2019c2.493-7.9801,6.5101-14.865,14.972-17.771v9.9259"/><path d="M262.94,214.02,257.99,210.34"/><path d="m266.19,209.06-2.9662-5.123"/></g><g fill="#40104c"><path d="m108.69,157.03c-3.3011,0.32362-5.2431,3.2621-6.1878,8.0754v20.646h12.376v-20.646c-0.94475-4.8133-2.8867-7.7518-6.1878-8.0754z"/><path d="m229.69,228.34c-4.1675,0.40854-6.6192,4.1183-7.812,10.195v22.28h15.624v-22.28c-1.1927-6.0767-3.6444-9.7865-7.812-10.195z"/><path d="m149.04,228.34c-4.1675,0.40854-6.6192,4.1183-7.812,10.195v22.28h15.624v-22.28c-1.1927-6.0767-3.6444-9.7865-7.812-10.195z"/><path d="m189.35,157.03c-3.3011,0.32362-5.2431,3.2621-6.1878,8.0754v20.646h12.376v-20.646c-0.94475-4.8133-2.8867-7.7518-6.1878-8.0754z"/><path d="m260.5,125.79c-2.694,0.3178-4.2789,3.2036-5.0499,7.9306v11.47h10.1v-11.47c-0.77101-4.727-2.3559-7.6128-5.0499-7.9306z"/><path d="m269.94,207.3c-4.7501,0.49985-7.5446,5.0386-8.904,12.473v41.013h17.808z"/></g></g><use xlink:href="#half" transform="matrix(-1,0,0,1,540,0)"/></g></svg>`;
  tabLabel.title = 'Mallorca Manager';

  const container = document.createElement('div');
  container.style.paddingInline = '1rem';
  container.appendChild(getTabHeader());
  container.appendChild(getTabContent());
  container.appendChild(getTabFooter());
  tabPane.appendChild(container);
}

function getTabHeader() {
  const header = document.createElement('div');
  header.innerHTML = `
    <h6 style="margin: 0">Mallorca Manager</h6>
    <p>v${GM_info.script.version}</p>
  `;
  return header;
}

function getTabFooter() {
  const footer = document.createElement('div');
  footer.innerHTML = `
    <hr style="margin-bottom: 0.5rem">
    <div style="font-size: 0.8rem; display: flex; gap: 1rem; margin-bottom: 1rem">
      <a href="https://carlosveny.com" target="_blank">carlosveny.com</a>
      <a href="https://www.waze.com/user/editor/carlosveny" target="_blank">WME carlosveny</a>
    </div>
  `;
  return footer;
}

function getTabContent() {
  const analizeButton = document.createElement('button');
  analizeButton.setAttribute('id', ID_ANALIZE1);
  analizeButton.setAttribute('class', 'analize');
  analizeButton.innerText = 'Análisis simple';
  analizeButton.onclick = loadSimpleData;

  const analizeButton2 = document.createElement('button');
  analizeButton2.setAttribute('id', ID_ANALIZE2);
  analizeButton2.setAttribute('class', 'analize');
  analizeButton2.innerText = `Análisis full (${BBOXES_FULL.length})`;
  analizeButton2.onclick = loadFullData;

  const analizeContainer = document.createElement('div');
  analizeContainer.style.display = 'flex';
  analizeContainer.style.justifyContent = 'space-between';
  analizeContainer.style.gap = '3rem';
  analizeContainer.appendChild(analizeButton);
  analizeContainer.appendChild(analizeButton2);

  const resultContainer = document.createElement('div');
  resultContainer.setAttribute('id', ID_RESULT_CONTAINER);

  const contentContainer = document.createElement('div');
  contentContainer.appendChild(analizeContainer);
  contentContainer.appendChild(resultContainer);

  return contentContainer;
}

function generateTableAccordion(tableContent, title) {
  const accordionTitle = document.createElement('summary');
  accordionTitle.textContent = title;

  const accordion = document.createElement('details');
  accordion.open = true;
  accordion.appendChild(accordionTitle);
  accordion.appendChild(tableContent);
  return accordion;
}

function getTableStreets(streets) {
  const table = document.createElement('table');
  table.setAttribute('class', CLASS_TABLE);
  table.innerHTML = `
      <tr>
        <th>Nombre</th>
        <th>Ciudad</th>
        <th>Placa</th>
        <th>Dirección</i></th>
        <th><i style="margin-left: 0.1rem" class="fa fa-mouse-pointer"></i></th>
      </tr>
    `;

  streets.forEach(street => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    nameCell.innerText = street.name;
    const cityCell = document.createElement('td');
    cityCell.innerText = street.cityID ? CITIES.find(city => city.id === street.cityID)?.name : '';
    const shieldCell = document.createElement('td');
    shieldCell.innerHTML = `<div class="img-container">${getShieldImage(street.signType, street.signText)}</div>`;
    const directionCell = document.createElement('td');
    directionCell.innerText = street.direction;
    const linkCell = document.createElement('td');
    linkCell.title = 'Abrir PL';
    const link = getPermalinkFromStreetId(street.id);
    linkCell.innerHTML = `<a href="${link}" target="_blank" class="${link ? '' : 'disabled'}"><i class="fa fa-link"></i></a>`;

    row.appendChild(nameCell);
    row.appendChild(cityCell);
    row.appendChild(shieldCell);
    row.appendChild(directionCell);
    row.appendChild(linkCell);
    table.appendChild(row);
  });
  return table;
}

function getTableNodes(nodes) {
  const table = document.createElement('table');
  table.setAttribute('class', CLASS_TABLE);
  table.innerHTML = `
      <tr>
        <th>Placas</th>
        <th><i style="margin-left: 0.1rem" class="fa fa-mouse-pointer"></i></th>
      </tr>
    `;

  nodes.forEach(node => {
    const row = document.createElement('tr');
    const shieldsCell = document.createElement('td');
    const htmlShields = node.roadShields.map(shield => getShieldImage(shield.type, shield.text));
    shieldsCell.innerHTML = `<div class="img-container">${htmlShields.join('')}</div>`;
    const linkCell = document.createElement('td');
    linkCell.title = 'Abrir PL';
    const link = getPermalinkFromIdAndCoords(node.id, node.coordinates, 'nodes');
    linkCell.innerHTML = `<a href="${link}" target="_blank" class="${link ? '' : 'disabled'}"><i class="fa fa-link"></i></a>`;

    row.appendChild(shieldsCell);
    row.appendChild(linkCell);
    table.appendChild(row);
  });
  return table;
}

function getShieldImage(type, text) {
  return `<img src="${URL_SHIELD}/${type}?text=${text}"/>`;
}

function triggerSpinner(activate, analizeId) {
  if (activate) {
    document.getElementById(analizeId).innerText = '';
  } else {
    document.getElementById(ID_ANALIZE1).innerText = 'Análisis simple';
    document.getElementById(ID_ANALIZE2).innerText = `Análisis full (${BBOXES_FULL.length})`;
  }
  document.getElementById(analizeId).classList.toggle('loading', activate);
  document.getElementById(ID_ANALIZE1).disabled = activate;
  document.getElementById(ID_ANALIZE2).disabled = activate;
}

function loadCSS() {
  const style = document.createElement('style');
  style.textContent = `
    #${ID_RESULT_CONTAINER} {
      details {
        margin-bottom: 1rem;
      }
      details > summary {
        display: list-item;
        list-style: disclosure-closed;
        cursor: pointer;
        margin: 0 0 0.2rem 1rem;
        font-weight: 600;
      }

      details[open] > summary {
        list-style: disclosure-open;
      }
    }
    .${CLASS_TABLE} {
      border-collapse: collapse;
      width: 100%;
      th, td {
        border: 1px solid #dddddd;
        text-align: left;
        padding: 2px;
      }
      th {
        font-weight: 500;
        &:last-child {
          width: 1.3rem;
        }
      }
      td {
        font-size: 0.9rem;
        line-height: 1.1rem;
        .img-container {
          display: flex;
          gap: 0.5rem;
          overflow: hidden;
          height: 2rem;
          img {
            height: 3rem;
            transform: translateY(-7px);
          }
        }
        a {
          text-decoration: none;
          &.disabled {
            opacity: 0.5;
            pointer-events: none;
          }
        }
      }
    }
    .analize:disabled {
      opacity: 0.4;
    }
    .analize:hover:not(:disabled) {
      background-color: #0585db
    }
    .analize {
      width: 100%;
      height: 1.4rem;
      margin-bottom: 1rem;
      background-color: #0099ff;
      color: white;
      padding: .2rem .75rem;
      border-radius: 1rem;
      border: 0;
      line-height: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
    }
    .analize.loading::before {
      content: "";
      width: 12px;
      height: 12px;
      border: 2px solid #FFF;
      border-bottom-color: transparent;
      border-radius: 50%;
      box-sizing: border-box;
      animation: rotation 1s linear infinite;
    }

    @keyframes rotation {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `;

  document.head.appendChild(style);
}

// ----------------------------------------------------
// WME CORE FUNCTIONS
// ----------------------------------------------------

function checkWazeReady() {
  SDK.DataModel.Countries.getTopCountry().then(init);
}

function getPermalinkFromStreetId(streetId) {
  const segment = SEGMENTS.find(
    segment => segment.primaryStreetID === streetId || segment.streetIDs?.includes(streetId),
  );
  const coords = segment?.geometry?.coordinates[0];
  return getPermalinkFromIdAndCoords(segment?.id, coords, 'segments');
}

function getPermalinkFromIdAndCoords(id, coords, type) {
  const origin = unsafeWindow.location.origin;
  return coords?.length
    ? `${origin}/editor?env=row&lat=${coords[1]}&lon=${coords[0]}&zoomLevel=17&${type}=${id}`
    : null;
}

function getNodesWithRoadShields(data, currentNodes) {
  const segmentsById = new Map((data?.segments?.objects || []).map(segment => [segment.id, segment]));
  const nodesById = new Map((data?.nodes?.objects || []).map(node => [node.id, node]));
  return [
    ...Object.entries(data?.connections || {})
      .map(([key, connection]) => ({
        key,
        roadShields: Object.values(connection).flatMap(cn => Object.values(cn.turnGuidance?.roadShields || {})),
      }))
      .filter(({ roadShields }) => roadShields.length > 0)
      .reduce(
        (acc, { key, roadShields }) => {
          const segment = segmentsById.get(parseInt(key, 10));
          if (!segment) return acc;
          const nodeId = key.endsWith('f') ? segment.toNodeID : segment.fromNodeID;
          const node = acc.get(nodeId) || {
            id: nodeId,
            coordinates: nodesById.get(nodeId)?.geometry?.coordinates,
            roadShields: [],
          };
          roadShields
            .filter(
              s => !node.roadShields.some(r => r.type === s.type && r.text === s.text && r.direction === s.direction),
            )
            .forEach(s => node.roadShields.push(s));
          return acc.set(nodeId, node);
        },
        new Map(currentNodes.map(node => [node.id, node])),
      )
      .values(),
  ];
}
