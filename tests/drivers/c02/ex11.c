#include "../driver.h"

void	ft_putstr_non_printable(char *str);

int	main(int argc, char **argv)
{
	static char	bytes[] = {'C', 'o', 'u', 'c', 'o', 'u', '\n', 't', 'u', ' ', 'v', 'a', 's', ' ', '?', 127, (char)200, 0};

	if (argc > 1)
	{
		for (int i = 1; i < argc; i++)
		{
			ft_putstr_non_printable(argv[i]);
			write(1, "\n", 1);
		}
		return (0);
	}
	ft_putstr_non_printable(bytes);
	write(1, "\n", 1);
	return (0);
}
