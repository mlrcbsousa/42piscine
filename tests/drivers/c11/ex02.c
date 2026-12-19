#include "../driver.h"

static int	has_digit(char *s)
{
	for (; *s; s++)
		if (*s >= '0' && *s <= '9')
			return (1);
	return (0);
}

int	ft_any(char **tab, int (*f)(char*));

/* is there any argument with a digit? */
int	main(int argc, char **argv)
{
	static char	*none[] = {"abc", "def", NULL};
	static char	*empty[] = {NULL};

	if (argc > 1)
	{
		printf("any has a digit: %d\n", ft_any(argv + 1, has_digit));
		return (0);
	}
	printf("{\"abc\", \"def\"}: %d\n", ft_any(none, has_digit));
	none[1] = "d3f";
	printf("{\"abc\", \"d3f\"}: %d\n", ft_any(none, has_digit));
	printf("{}: %d\n", ft_any(empty, has_digit));
	return (0);
}
