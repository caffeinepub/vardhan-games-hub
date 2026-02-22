import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";

actor {
  type Category = {
    #trending;
    #action;
    #battleground;
    #racing;
    #popular;
  };

  type Game = {
    name : Text;
    description : Text;
    thumbnailUrl : Text;
    fileSize : Nat;
    category : Category;
    downloads : Nat;
  };

  module Game {
    public func compare(a : Game, b : Game) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let gameMap = Map.empty<Text, Game>();

  public shared ({ caller }) func initialize() : async () {
    let games = [
      {
        name = "Space Invaders";
        description = "Classic arcade shooter game";
        thumbnailUrl = "/thumbnails/space_invaders.png";
        fileSize = 2048;
        category = #trending;
        downloads = 1500;
      },
      {
        name = "Zombie Survival";
        description = "Action-packed zombie shooter";
        thumbnailUrl = "/thumbnails/zombie_survival.png";
        fileSize = 4096;
        category = #action;
        downloads = 1200;
      },
      {
        name = "Battle Royale";
        description = "Multiplayer battleground game";
        thumbnailUrl = "/thumbnails/battle_royale.png";
        fileSize = 8192;
        category = #battleground;
        downloads = 1800;
      },
      {
        name = "Speed Racer";
        description = "High-speed racing game";
        thumbnailUrl = "/thumbnails/speed_racer.png";
        fileSize = 3072;
        category = #racing;
        downloads = 1100;
      },
      {
        name = "Galaxy Quest";
        description = "Space adventure game";
        thumbnailUrl = "/thumbnails/galaxy_quest.png";
        fileSize = 5120;
        category = #popular;
        downloads = 2000;
      },
      {
        name = "Dungeon Explorer";
        description = "Action-adventure dungeon game";
        thumbnailUrl = "/thumbnails/dungeon_explorer.png";
        fileSize = 2560;
        category = #trending;
        downloads = 900;
      },
      {
        name = "Sniper Elite";
        description = "First-person action shooter";
        thumbnailUrl = "/thumbnails/sniper_elite.png";
        fileSize = 4500;
        category = #action;
        downloads = 1300;
      },
      {
        name = "Island War";
        description = "Strategic battleground game";
        thumbnailUrl = "/thumbnails/island_war.png";
        fileSize = 9000;
        category = #battleground;
        downloads = 1700;
      },
      {
        name = "City Drift";
        description = "Urban racing challenge";
        thumbnailUrl = "/thumbnails/city_drift.png";
        fileSize = 3200;
        category = #racing;
        downloads = 1000;
      },
      {
        name = "Mystic Adventures";
        description = "Popular fantasy RPG";
        thumbnailUrl = "/thumbnails/mystic_adventures.png";
        fileSize = 6000;
        category = #popular;
        downloads = 2100;
      },
    ];

    games.forEach(func(game) { gameMap.add(game.name, game) });
  };

  public query ({ caller }) func getGamesByCategory(category : Category) : async [Game] {
    let games = gameMap.values().toArray();
    let filtered = games.filter(
      func(game) { game.category == category }
    );
    filtered.sort();
  };

  public query ({ caller }) func getAllGames() : async [Game] {
    gameMap.values().toArray().sort();
  };

  public query ({ caller }) func getGame(name : Text) : async ?Game {
    gameMap.get(name);
  };
};
