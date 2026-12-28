//=============================================================================
// CleanBattleSkills.js
// Unofficial mod for Fear & Hunger 2: Termina
//=============================================================================
/*:
 * @plugindesc v1.0.0 Hides passive skills from the skill list during battle.
 * @author alefCauan
 *
 * @help
 * In battle, the skill list only shows skills that can be used in battle.
 * Passive skills and skills that only work outside of battle are hidden from
 * that list. They keep working and still appear in the party menu.
 *
 * Skills you can't use right now (not enough Mind, no Rev points...) stay
 * visible and greyed out, as in the original game. The same goes for Wrench
 * toss and Flesh puppetry when their requirements are not met.
 *
 * No skill, save file or game data is changed.
 */
(function() {
    'use strict';

    // Skill occasions in RPG Maker MV: 0 always, 1 battle, 2 menu, 3 never.
    var ALWAYS = 0;
    var BATTLE = 1;

    // Locked versions of battle skills, always listed (greyed out):
    // 314, 693, 733 Flesh puppetry (no limbs), 387 Wrench toss (no wrench).
    var ALWAYS_LISTED = [314, 387, 693, 733];

    var usableInBattle = function(item) {
        return item.occasion === ALWAYS || item.occasion === BATTLE;
    };

    var _includes = Window_BattleSkill.prototype.includes;
    Window_BattleSkill.prototype.includes = function(item) {
        if (!_includes.call(this, item)) return false;
        if (usableInBattle(item)) return true;
        if (ALWAYS_LISTED.indexOf(item.id) < 0) return false;
        // Skip the locked version if the usable one is already in the list.
        return !this._actor.skills().some(function(other) {
            return other.name === item.name && usableInBattle(other);
        });
    };
})();
